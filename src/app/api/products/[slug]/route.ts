import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { authenticateAdmin } from "@/lib/auth";
import mongoose from "mongoose";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  try {
    await dbConnect();
    const { slug } = await params;
    
    // Check if slug is a MongoDB ObjectId or a slug string
    const isObjectId = mongoose.Types.ObjectId.isValid(slug) && slug.length === 24;
    const query = isObjectId ? { _id: slug } : { slug };
    
    const product = await Product.findOne(query).lean();
    if (!product) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }

    // Get category info
    let categoryName = null;
    let categorySlug = null;
    if (product.categoryId) {
      const category = await Category.findById(product.categoryId).lean();
      if (category) {
        categoryName = category.name;
        categorySlug = category.slug;
      }
    }

    const result = {
      ...product,
      id: product._id.toString(),
      categoryName,
      categorySlug,
      specifications: product.specifications instanceof Map 
        ? Object.fromEntries(product.specifications) 
        : product.specifications,
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function PUT(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const user = authenticateAdmin(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
  try {
    await dbConnect();
    const { slug } = await params;
    const body = await request.json();
    
    const isObjectId = mongoose.Types.ObjectId.isValid(slug) && slug.length === 24;
    const query = isObjectId ? { _id: slug } : { slug };
    
    const product = await Product.findOneAndUpdate(query, body, { new: true });
    return NextResponse.json(product);
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const user = authenticateAdmin(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
  try {
    await dbConnect();
    const { slug } = await params;
    
    const isObjectId = mongoose.Types.ObjectId.isValid(slug) && slug.length === 24;
    const query = isObjectId ? { _id: slug } : { slug };
    
    await Product.findOneAndDelete(query);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
