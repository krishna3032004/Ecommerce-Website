import connectDB from "@/app/db/connectDB";
import User from "@/app/models/User";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { sendEmail } from "@/app/lib/mailer"; // Ensure this can send a plain OTP

export async function POST(req) {
    await connectDB();
    const { email, username, password } = await req.json();

    try {
        if (!password || password.length < 6) {
            return NextResponse.json({ message: "Password must be at least 6 characters." }, { status: 400 });
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ message: "User with this email already exists." }, { status: 409 });
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Create a temporary token with user details and OTP
        const tempToken = jwt.sign(
            { email, username, password, otp },
            process.env.JWT_SECRET,
            { expiresIn: '10m' } // Token is valid for 10 minutes
        );

        // Send OTP to user's email
        await sendEmail({ email, otp });

        return NextResponse.json({ 
            message: "Verification OTP sent to your email.", 
            tempToken: tempToken // Send the token to the frontend
        }, { status: 200 });

    } catch (error) {
        return NextResponse.json({ message: "An error occurred.", error: error.message }, { status: 500 });
    }
}