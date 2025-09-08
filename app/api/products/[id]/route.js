import connectDB from "@/app/db/connectDB";
import Product from "@/app/models/Product";
import { NextResponse } from "next/server";

export async function GET(request) {
    await connectDB();
    try {
        // Step 1: Request URL se ID nikalein
        const url = new URL(request.url);
        // pathname hoga '/api/products/6785488861ef6045c70615f0'
        const pathParts = url.pathname.split('/');
        // Aakhri part hamesha ID hoga
        const id = pathParts[pathParts.length - 1];

        // Step 2: Us ID se product dhoondein
        const product = await Product.findById(id);

        if (!product) {
            return NextResponse.json({ message: "Product not found" }, { status: 404 });
        }
        return NextResponse.json(product, { status: 200 });
    } catch (error) {
        console.error(`Error fetching product:`, error);
        return NextResponse.json({ message: "Server Error", error: error.message }, { status: 500 });
    }
}