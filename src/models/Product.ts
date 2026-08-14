import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProduct extends Document {
  _id: mongoose.Types.ObjectId;
  title: string;
  slug: string;
  description?: string;
  originalPrice: number;
  salePrice?: number;
  stock: number;
  categoryId?: mongoose.Types.ObjectId;
  images: string[];
  specifications: Record<string, string>;
  tags: string[];
  variants: { name: string; options: string[] }[];
  featured: boolean;
  flashSale: boolean;
  flashSaleEnd?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String },
    originalPrice: { type: Number, required: true },
    salePrice: { type: Number },
    stock: { type: Number, default: 0 },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
    images: { type: [String], default: [] },
    specifications: { type: Map, of: String, default: {} },
    tags: { type: [String], default: [] },
    variants: { type: [{ name: String, options: [String] }], default: [] },
    featured: { type: Boolean, default: false },
    flashSale: { type: Boolean, default: false },
    flashSaleEnd: { type: Date },
  },
  { timestamps: true }
);

// Text index for search
ProductSchema.index({ title: "text", description: "text" });

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;
