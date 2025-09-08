import connectDB from "@/app/db/connectDB";
import User from "@/app/models/User";
import { NextResponse } from "next/server";

// 1. GET: User ka cart fetch karne ke liye
export async function GET(req) {
    await connectDB();
    // Middleware se user ki ID lenge
    const userId = req.headers.get('X-User-Id');

    try {
        const user = await User.findById(userId).populate('cart.product');
        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }
        return NextResponse.json(user.cart, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Server error", error: error.message }, { status: 500 });
    }
}

// 2. POST: Cart mein item add ya update karne ke liye
// export async function POST(req) {
//     await connectDB();
//     const userId = req.headers.get('X-User-Id');
//     const { productId, quantity } = await req.json();

//     try {
//         const user = await User.findById(userId);
//         if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });

//         const itemIndex = user.cart.findIndex(p => p.product.toString() === productId);

//         if (itemIndex > -1) {
//             // Item pehle se hai, to quantity update karo
//             user.cart[itemIndex].quantity = quantity;
//         } else {
//             // Naya item hai, to add karo
//             user.cart.push({ product: productId, quantity });
//         }

//         await user.save();
//         return NextResponse.json(user.cart, { status: 200 });
//     } catch (error) {
//         return NextResponse.json({ message: "Server error", error: error.message }, { status: 500 });
//     }
// }

export async function POST(req) {
    await connectDB();
    const userId = req.headers.get('X-User-Id');
    const { productId, quantity } = await req.json();

    try {
        const user = await User.findById(userId);
        if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });

        const itemIndex = user.cart.findIndex(p => p.product.toString() === productId);

        if (itemIndex > -1) {
            user.cart[itemIndex].quantity = quantity;
        } else {
            user.cart.push({ product: productId, quantity });
        }
        
        user.markModified('cart');
        await user.save();
        
        // Updated cart ko product details ke saath wapas bhejein
        const updatedUser = await User.findById(userId).populate('cart.product');

        return NextResponse.json(updatedUser.cart, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Server error", error: error.message }, { status: 500 });
    }
}


// 3. DELETE: Cart se item remove karne ke liye
export async function DELETE(req) {
    await connectDB();
    const userId = req.headers.get('X-User-Id');
    const { productId } = await req.json();

    try {
        await User.updateOne(
            { _id: userId },
            { $pull: { cart: { product: productId } } }
        );
        return NextResponse.json({ message: "Item removed successfully" }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ message: "Server error", error: error.message }, { status: 500 });
    }
}