import mongoose, { Schema, Document, Model } from "mongoose";

export interface IBanner extends Document {
  _id: mongoose.Types.ObjectId;
  title?: string;
  subtitle?: string;
  image: string;
  link?: string;
  position: "hero" | "sidebar";
  sortOrder: number;
  active: boolean;
  createdAt: Date;
}

const BannerSchema = new Schema<IBanner>(
  {
    title: { type: String },
    subtitle: { type: String },
    image: { type: String, required: true },
    link: { type: String },
    position: { type: String, enum: ["hero", "sidebar"], default: "hero" },
    sortOrder: { type: Number, default: 0 },
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Banner: Model<IBanner> =
  mongoose.models.Banner || mongoose.model<IBanner>("Banner", BannerSchema);

export default Banner;
