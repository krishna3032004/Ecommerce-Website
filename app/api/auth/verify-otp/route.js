import connectDB from "@/app/db/connectDB";
import User from "@/app/models/User";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

export async function POST(req) {
    await connectDB();
    const { otp, tempToken } = await req.json();

    try {
        if (!otp || !tempToken) {
            return NextResponse.json({ message: "Missing OTP or token." }, { status: 400 });
        }

        // Verify the temporary token
        const decodedToken = jwt.verify(tempToken, process.env.JWT_SECRET);
        
        const { email, username, password, otp: otpFromToken } = decodedToken;

        // Check if OTP matches
        if (otp !== otpFromToken) {
            return NextResponse.json({ message: "Invalid OTP." }, { status: 400 });
        }

        // Hash the password from the token
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create and save the new user
        const newUser = new User({
            email,
            username,
            password: hashedPassword,
            isVerified: true
        });

        await newUser.save();

        return NextResponse.json({ message: "User registered successfully!" }, { status: 201 });

    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return NextResponse.json({ message: "Session expired. Please try registering again." }, { status: 400 });
        }
        if (error instanceof jwt.JsonWebTokenError) {
            return NextResponse.json({ message: "Invalid session. Please try again." }, { status: 400 });
        }
        return NextResponse.json({ message: "An error occurred.", error: error.message }, { status: 500 });
    }
}