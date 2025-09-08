import connectDB from "@/app/db/connectDB";
import User from "@/app/models/User";
import { sendEmail } from "@/app/lib/mailer";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken"; // <--- YEH LINE MISSING THI

export async function POST(req) {
    try {
        await connectDB();
        const { email } = await req.json();
        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Create a temporary token with user's email and OTP
        const tempToken = jwt.sign(
            { email, otp }, // Payload
            process.env.JWT_SECRET, // Your secret key
            { expiresIn: '10m' } // Token is valid for 10 minutes
        );

        // Send OTP to user's email
        await sendEmail({ email, otp });

        return NextResponse.json({ 
            message: "Password reset OTP sent to your email",
            tempToken: tempToken // Send the token to the frontend
        }, { status: 200 });
    } catch (error) {
        console.error("Forgot Password Error:", error); // For debugging on the server
        return NextResponse.json({ message: "An error occurred" }, { status: 500 });
    }
}