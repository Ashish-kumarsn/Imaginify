import { Schema, model, models, Document } from "mongoose";

export interface IUser extends Document {
  clerkId: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  photo: string;
  creditBalance: number;
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    clerkId: {
      type: String,
      required: true,
      unique: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    username: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
    },
    photo: {
      type: String,
      required: true,
    },
    creditBalance: {
      type: Number,
      default: 10,
    },
  },
  { timestamps: true }
);

// ✅ Avoid model overwrite in dev
const User = models.User || model<IUser>("User", UserSchema);

export default User;
