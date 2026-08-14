import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICustomCode extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  position: "head" | "body";
  code: string;
  active: boolean;
  createdAt: Date;
}

const CustomCodeSchema = new Schema<ICustomCode>(
  {
    name: { type: String, required: true },
    position: { type: String, enum: ["head", "body"], required: true },
    code: { type: String, required: true },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const CustomCode: Model<ICustomCode> =
  mongoose.models.CustomCode || mongoose.model<ICustomCode>("CustomCode", CustomCodeSchema);

export default CustomCode;
