import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";
import { authenticateAdmin } from "@/lib/auth";
import mongoose from "mongoose";

export async function GET(request: Request) {
  try {
    await dbConnect();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search");
    const category = searchParams.get("category");
    const featured = searchParams.get("featured");
    const flashSale = searchParams.get("flashSale");
    const limit = parseInt(searchParams.get("limit") || "50");
    const offset = parseInt(searchParams.get("offset") || "0");
    const sort = searchParams.get("sort") || "newest";

    // Build query
    interface QueryType {
      $or?: Array<{ title?: RegExp; description?: RegExp }>;
      categoryId?: mongoose.Types.ObjectId;
      featured?: boolean;
      flashSale?: boolean;
    }
    const query: QueryType = {};

    if (search) {
      query.$or = [
        { title: new RegExp(search, "i") },
        { description: new RegExp(search, "i") },
      ];
    }

    if (category) {
      const cat = await Category.findOne({ slug: category });
      if (cat) {
        query.categoryId = cat._id;
      }
    }

    if (featured === "true") query.featured = true;
    if (flashSale === "true") query.flashSale = true;

    let sortOption: Record<string, 1 | -1> = { createdAt: -1 };
    if (sort === "price_asc") sortOption = { originalPrice: 1 };
    else if (sort === "price_desc") sortOption = { originalPrice: -1 };

    const products = await Product.find(query)
      .sort(sortOption)
      .skip(offset)
      .limit(limit)
      .lean();

    // Join with category
    const categoryIds = products
      .map((p) => p.categoryId?.toString())
      .filter((id): id is string => Boolean(id));
    const categories = categoryIds.length > 0 
      ? await Category.find({ _id: { $in: categoryIds } }).lean()
      : [];
    const catMap = new Map(categories.map((c) => [c._id.toString(), c]));

    const result = products.map((p) => {
      const cat = p.categoryId ? catMap.get(p.categoryId.toString()) : null;
      return {
        ...p,
        id: p._id.toString(),
        categoryName: cat?.name || null,
        categorySlug: cat?.slug || null,
        specifications: p.specifications instanceof Map ? Object.fromEntries(p.specifications) : p.specifications,
      };
    });

    const total = await Product.countDocuments(query);

    return NextResponse.json({ products: result, total });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  const user = authenticateAdmin(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  
  try {
    await dbConnect();
    const body = await request.json();
    const slug = body.slug || body.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const product = await Product.create({ ...body, slug });
    return NextResponse.json(product);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
