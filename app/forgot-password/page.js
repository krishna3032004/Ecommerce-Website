"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [step, setStep] = useState(1); // Step 1 for email, Step 2 for OTP & new password
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const [tempToken, setTempToken] = useState("");
     const [showPassword, setShowPassword] = useState(false);

    // Step 1: User submits email to receive OTP
    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setMessage("");

        const res = await fetch("/api/auth/forgot-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });

        const data = await res.json();
        setLoading(false);
        if (!res.ok) {
            setError(data.message);
            return;
        }
        setMessage(data.message);
        setTempToken(data.tempToken);
        setStep(2); // Move to the next step
    };

    // Step 2: User submits OTP and new password to reset it
    const handleResetPassword = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setMessage("");

        const res = await fetch("/api/auth/reset-password", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, otp, newPassword, tempToken }),
        });

        const data = await res.json();
        setLoading(false);
        if (!res.ok) {
            setError(data.message);
            return;
        }
        setMessage(data.message + ". Redirecting to login...");
        setTimeout(() => router.push('/login'), 2000);
    };

    return (
        <div>
            <div className='text-white container mx-auto pt-32 md:pt-20 '>
                <h1 className='text-center font-semibold text-3xl text-black'>Reset Your Password</h1>
            </div>
            {step === 1 ? (
                // Form for Step 1: Enter Email
                <form onSubmit={handleSendOtp} className="flex flex-col gap-4 min-h-[70.3vh] items-center mt-[5vh] pb-[20vh] md:pb-10">
                    {/* <form onSubmit={handleSendOtp} className="bg-white p-8 rounded-xl shadow-md w-96"> */}
                    {/* <h2 className="text-2xl font-bold mb-6 text-center">Forgot Password</h2> */}
                    {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="email" className='text-sm '>E-mail</label>
                        <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' type="email" name='email' value={email} onChange={(e) => setEmail(e.target.value)} placeholder='john@gmail.com' required />
                    </div>
                    {/* <input
                        className="w-full p-2 mb-4 border rounded"
                        placeholder="Enter your email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    /> */}
                    <div className=' flex gap-3 flex-col'>
                        <button
                            type="submit"
                            disabled={loading}
                            className="text-white text-base rounded-lg w-60 py-[1vh] bg-red-400"
                        >
                            {loading ? "Sending OTP..." : "Send OTP"}
                        </button>
                        <p className="text-center mt-4">
                            <Link href="/login" className="text-blue-500 hover:underline">Back to Login</Link>
                        </p>
                    </div>
                </form>
            ) : (
                // Form for Step 2: Enter OTP and New Password
                <form onSubmit={handleResetPassword} className="flex flex-col gap-4 min-h-[70.3vh] items-center mt-[5vh] pb-[20vh] md:pb-10">
                    {/* <h2 className="text-2xl font-bold mb-6 text-center">Reset Password</h2> */}
                    {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                    {message && <p className="text-green-500 mt-4 text-center">{message}</p>}
                    <input className="w-full p-2 mb-4 border border-gray-200 rounded bg-gray-100" value={email} readOnly />
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="newpassword" className='text-sm'>New Password</label>
                        <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' type="text" name='newpassword' value={newPassword} onChange={e => setNewPassword(e.target.value)} placeholder='Enter new password' required />
                    </div>
                    <div className='flex flex-col gap-1'>
                        <label htmlFor="verification" className='text-sm'>Confirmation Code</label>
                        <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' name='verification' value={otp} onChange={e => setOtp(e.target.value)} type="text" placeholder='code' required />
                    </div>
                    {/* <input
                        className="w-full p-2 mb-4 border rounded"
                        placeholder="Enter OTP"
                        value={otp}
                        onChange={e => setOtp(e.target.value)}
                        required
                    /> */}
                    {/* <input
                        className="w-full p-2 mb-6 border rounded"
                        type="password"
                        placeholder="New Password"
                        value={newPassword}
                        onChange={e => setNewPassword(e.target.value)}
                        required
                    /> */}
                    <div className=' flex gap-3 flex-col'>
                        <button
                            type="submit"
                            disabled={loading}
                            className="text-white text-base rounded-lg w-60 py-[1vh] bg-red-400"
                        >
                            {loading ? "Resetting..." : "Reset Password"}
                        </button>
                    </div>
                </form>
            )}
            {/* </div> */}
        </div>
    );
}