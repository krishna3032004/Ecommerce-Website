import connectDB from "@/app/db/connectDB";
import Product from "@/app/models/Product";
import { NextResponse } from "next/server";

export async function GET(req) {
    await connectDB();
    try {
        const { searchParams } = new URL(req.url);
        const category = searchParams.get('category');
        const minPrice = searchParams.get('minPrice');
        const maxPrice = searchParams.get('maxPrice');

        let query = {};

        // Category filter
        if (category) {
            query.type = category;
        }

        // Price filter
        if (minPrice || maxPrice) {
            query.amount = {};
            if (minPrice) {
                query.amount.$gte = Number(minPrice);
            }
            if (maxPrice) {
                query.amount.$lte = Number(maxPrice);
            }
        }

        const products = await Product.find(query);
        
        return NextResponse.json(products, { status: 200 });
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json({ message: "Server Error" }, { status: 500 });
    }
}