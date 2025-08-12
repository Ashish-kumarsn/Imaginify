"use server";

import { revalidatePath } from "next/cache";
import { currentUser } from "@clerk/nextjs/server";
import { connectToDatabase } from "../database/mongoose";
import { handleError } from "../utils";
import User from "../database/models/user.model";

interface CreateUserParams {
  clerkId: string;
  email: string;
  firstName?: string;
  lastName?: string;
  username?: string;
  photo?: string;
  creditBalance?: number;
}

interface UpdateUserParams {
  firstName?: string;
  lastName?: string;
  username?: string;
  photo?: string;
  creditBalance?: number;
  email?: string;
}


// ✅ CREATE a new user or return existing (checks both clerkId + email)
export async function createUser(user: CreateUserParams) {
  try {
    await connectToDatabase();

    const existingUser = await User.findOne({
      $or: [{ clerkId: user.clerkId }, { email: user.email }],
    });

    if (existingUser) return JSON.parse(JSON.stringify(existingUser));

    const newUser = await User.create(user);
    return JSON.parse(JSON.stringify(newUser));
  } catch (error) {
    handleError(error);
  }
}

// ✅ READ user by Clerk ID
export async function getUserByClerkId(clerkId: string) {
  try {
    await connectToDatabase();

    let user = await User.findOne({ clerkId });

    if (!user) {
      const clerkUser = await currentUser();
      if (!clerkUser) throw new Error("Clerk user not found");

      const email = clerkUser.emailAddresses?.[0]?.emailAddress || "";

      // 🔍 Avoid duplicate: check if user exists with this email
      const existingByEmail = await User.findOne({ email });
      if (existingByEmail) return JSON.parse(JSON.stringify(existingByEmail));

      user = await User.create({
        clerkId,
        firstName: clerkUser.firstName || "New",
        lastName: clerkUser.lastName || "User",
        username: clerkUser.username || clerkUser.id || "unknown-user",
        photo: clerkUser.imageUrl || "/assets/default-profile.png",
        email,
        creditBalance: 10,
      });
    }

    return JSON.parse(JSON.stringify(user));
  } catch (error) {
    handleError(error);
  }
}

// ✅ Compatibility wrapper (for pages that use getUserById)
export const getUserById = getUserByClerkId;

// ✅ READ user by MongoDB _id
export async function getUserByMongoId(userId: string) {
  try {
    await connectToDatabase();

    const user = await User.findById(userId);
    if (!user) throw new Error("User not found");

    return JSON.parse(JSON.stringify(user));
  } catch (error) {
    handleError(error);
  }
}

// ✅ UPDATE user by Clerk ID
export async function updateUser(clerkId: string, user: UpdateUserParams) {
  try {
    await connectToDatabase();

    const updatedUser = await User.findOneAndUpdate({ clerkId }, user, {
      new: true,
    });

    if (!updatedUser) throw new Error("User update failed");
    return JSON.parse(JSON.stringify(updatedUser));
  } catch (error) {
    handleError(error);
  }
}

// ✅ DELETE user by Clerk ID
export async function deleteUser(clerkId: string) {
  try {
    await connectToDatabase();

    const userToDelete = await User.findOne({ clerkId });
    if (!userToDelete) throw new Error("User not found");

    const deletedUser = await User.findByIdAndDelete(userToDelete._id);
    revalidatePath("/");
    return deletedUser ? JSON.parse(JSON.stringify(deletedUser)) : null;
  } catch (error) {
    handleError(error);
  }
}

// ✅ UPDATE credit balance (used after Stripe webhook purchase)
export async function updateCredits(userId: string, creditFee: number) {
  try {
    await connectToDatabase();

    const updatedUserCredits = await User.findOneAndUpdate(
      { $or: [{ _id: userId }, { clerkId: userId }] },
      { $inc: { creditBalance: creditFee } },
      { new: true }
    );

    if (!updatedUserCredits) throw new Error("User credits update failed");

    return JSON.parse(JSON.stringify(updatedUserCredits));
  } catch (error) {
    handleError(error);
  }
}
