import connectDB from "@/app/db/connectDB";
// import Product from "@/models/Product";
import Product from "@/app/models/Product";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    const products = await Product.find({ featured: true });
    return NextResponse.json(products);
  } catch (err) {
    console.error("Error fetching featured products:", err);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
