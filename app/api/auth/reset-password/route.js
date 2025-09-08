import connectDB from "@/app/db/connectDB";
import User from "@/app/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken"; // <--- YEH LINE BHI MISSING THI

export async function POST(req) {
    try {
        await connectDB();
        const { email, otp, newPassword, tempToken } = await req.json();

        // Verify the temporary token first
        const decodedToken = jwt.verify(tempToken, process.env.JWT_SECRET);
        
        const { email: emailFromToken, otp: otpFromToken } = decodedToken;

        // Double-check if the email from token matches the request
        if (emailFromToken !== email) {
            return NextResponse.json({ message: "Invalid token." }, { status: 400 });
        }
        
        // Check if the user-provided OTP matches the OTP from the token
        if (otpFromToken !== otp ) {
            return NextResponse.json({ message: "Invalid OTP." }, { status: 400 });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ message: "User not found." }, { status: 404 });
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();

        return NextResponse.json({ message: "Password has been reset successfully" }, { status: 200 });
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            return NextResponse.json({ message: "Session expired. Please try again." }, { status: 400 });
        }
        console.error("Reset Password Error:", error); // For debugging
        return NextResponse.json({ message: "An error occurred" }, { status: 500 });
    }
}