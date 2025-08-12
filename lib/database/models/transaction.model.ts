import { Document, Schema, model, models } from "mongoose";

export interface ITransaction extends Document {
  stripeId: string;
  amount: number;
  credits: number;
  plan: string;
  buyer: Schema.Types.ObjectId;
  createdAt: Date;
}

const TransactionSchema = new Schema<ITransaction>({
  createdAt: {
    type: Date,
    default: Date.now,
  },
  stripeId: {
    type: String,
    required: true,
    unique: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  plan: {
    type: String,
    required: true,
  },
  credits: {
    type: Number,
    required: true,
  },
  buyer: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
});

// ✅ Prevent model overwrite in dev
const Transaction = models.Transaction || model<ITransaction>("Transaction", TransactionSchema);

export default Transaction;
