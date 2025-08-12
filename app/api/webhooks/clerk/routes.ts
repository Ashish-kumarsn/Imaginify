/* eslint-disable camelcase */
import { clerkClient } from "@clerk/nextjs";
import { WebhookEvent } from "@clerk/nextjs/server";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { Webhook } from "svix";

import {
  createUser,
  deleteUser,
  updateUser,
} from "@/lib/actions/user.actions";

export async function POST(req: Request) {
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

  if (!WEBHOOK_SECRET) {
    throw new Error("❌ Missing WEBHOOK_SECRET. Please set it in your .env or .env.local file.");
  }

  const headerPayload = headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");

  if (!svix_id || !svix_timestamp || !svix_signature) {
    console.error("❌ Missing Svix headers.");
    return new Response("Missing Svix headers", { status: 400 });
  }

  const payload = await req.json();
  const body = JSON.stringify(payload);

  const wh = new Webhook(WEBHOOK_SECRET);

  let evt: WebhookEvent;

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent;
    console.log("✅ Clerk event verified:", evt.type);
  } catch (err) {
    console.error("❌ Clerk webhook verification failed:", err);
    return new Response("Webhook verification failed", { status: 400 });
  }

  const eventType = evt.type;
  const { id } = evt.data;

  switch (eventType) {
    case "user.created": {
      console.log("📥 Handling Clerk user.created");

      const {
        email_addresses,
        image_url,
        first_name,
        last_name,
        username,
      } = evt.data;

      const user = {
        clerkId: id,
        email: email_addresses?.[0]?.email_address || "",
        username: username || `user-${id}`,
        firstName: first_name || "First",
        lastName: last_name || "Last",
        photo: image_url || "/assets/default-profile.png",
      };

      console.log("📦 Creating user:", user);

      const newUser = await createUser(user);

      if (newUser) {
        await clerkClient.users.updateUserMetadata(id, {
          publicMetadata: {
            userId: newUser._id,
          },
        });
        console.log("✅ User created and Clerk metadata updated:", newUser._id);
      }

      return NextResponse.json({ message: "User created", user: newUser });
    }

    case "user.updated": {
      console.log("🔄 Handling Clerk user.updated");

      const {
        image_url,
        first_name,
        last_name,
        username,
      } = evt.data;

      const updatedUser = await updateUser(id, {
        firstName: first_name,
        lastName: last_name,
        username: username || `user-${id}`,
        photo: image_url || "/assets/default-profile.png",
      });

      console.log("✅ User updated:", updatedUser?._id);

      return NextResponse.json({ message: "User updated", user: updatedUser });
    }

    case "user.deleted": {
      console.log("❌ Handling Clerk user.deleted");

      const deletedUser = await deleteUser(id);
      console.log("✅ User deleted:", deletedUser?._id);

      return NextResponse.json({ message: "User deleted", user: deletedUser });
    }

    default: {
      console.log("ℹ️ Unhandled Clerk webhook:", eventType);
      break;
    }
  }

  return new Response("Event received", { status: 200 });
}
