import { Document, Schema, model, models, Types } from "mongoose";

// Input data interface for creating/updating images (no Mongoose document props)
export interface IImageInput {
  title: string;
  transformationType: string;
  publicId: string;
  secureURL: string;
  width?: number;
  height?: number;
  config?: object;
  transformationUrl?: string;
  aspectRatio?: string;
  color?: string;
  prompt?: string;
  tags?: string[];
}

// Full Mongoose document interface extending input + Document props
export interface IImage extends IImageInput, Document {
  _id: Types.ObjectId;
  author: Schema.Types.ObjectId | {
    _id: string;
    firstName: string;
    lastName: string;
  };
  createdAt?: Date;
  updatedAt?: Date;
}

const ImageSchema = new Schema<IImage>({
  title: { type: String, required: true },
  transformationType: { type: String, required: true },
  publicId: { type: String, required: true },
  secureURL: { type: String, required: true },
  width: { type: Number },
  height: { type: Number },
  config: { type: Schema.Types.Mixed },
  transformationUrl: { type: String },
  aspectRatio: { type: String },
  color: { type: String },
  prompt: { type: String },
  tags: [{ type: String }],
  author: { type: Schema.Types.ObjectId, ref: "User", required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Avoid model overwrite error in dev with HMR
const Image = models.Image || model<IImage>("Image", ImageSchema);

export default Image;
