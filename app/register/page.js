"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function RegisterPage() {
    const [user, setUser] = useState({ email: "", username: "", password: "" });
    const [otp, setOtp] = useState("");
    const [tempToken, setTempToken] = useState(""); // State to store the temporary token
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [step, setStep] = useState(1); // 1 for details, 2 for OTP
    const [loading, setLoading] = useState(false);
    const router = useRouter();
     const [showPassword, setShowPassword] = useState(false);

    const handleChange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value });
    };

    // Step 1: Send user details to get OTP and tempToken
    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setMessage("");

        const res = await fetch("/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user),
        });

        const data = await res.json();
        setLoading(false);
        if (!res.ok) {
            setError(data.message);
            return;
        }
        setMessage(data.message);
        setTempToken(data.tempToken); // Save the token received from backend
        setStep(2); // Move to OTP step
    };

    // Step 2: Send OTP and tempToken to create user
    const handleVerifyAndRegister = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setMessage("");

        const res = await fetch("/api/auth/verify-otp", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ otp, tempToken }), // Send OTP and token
        });

        const data = await res.json();
        setLoading(false);
        if (!res.ok) {
            setError(data.message);
            return;
        }

        // On successful registration, redirect to login
        router.push("/login");
    };

    return (

        <div>
            <div className='text-white container mx-auto pt-32 md:pt-20 '>
                <h1 className='text-center font-semibold text-3xl text-black'>{step === 1 ? 'Register' : 'Verify Your Email'}</h1>
            </div>
            {/* <div className="flex justify-center items-center min-h-screen bg-gray-100"> */}
            <form onSubmit={step === 1 ? handleSendOtp : handleVerifyAndRegister} className="flex flex-col gap-4 min-h-[70.3vh] items-center mt-[5vh] pb-[20vh] md:pb-10 ">


                {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                {message && <p className="text-green-500 mb-4 text-center">{message}</p>}

                {step === 1 ? (
                    <>
                        <div className='flex flex-col gap-1'>
                            <label htmlFor="username" className='text-sm'>Username</label>
                            <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' name='username' value={user.username} onChange={handleChange} type="text" placeholder='john' required />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <label htmlFor="email" className='text-sm'>E-mail</label>
                            <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' name='email' value={user.email} onChange={handleChange} type="text" placeholder='john@gmail.com' required />
                        </div>
                        <div className='flex flex-col gap-1'>
                            <label htmlFor="password" className='text-sm'>Password</label>
                            <div className="relative mb-6">
                                <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' name='password' value={user.password} onChange={handleChange} type={showPassword ? "text" : "password"} placeholder='Enter your password' required />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 px-3 flex items-center text-gray-500"
                                >
                                    {/* Eye icon */}
                                    {showPassword ? (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
                                    ) : (
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" /><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" /><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" /><line x1="2" x2="22" y1="2" y2="22" /></svg>
                                    )}
                                </button>
                            </div>
                        </div>
                        {/* <input name="email" className="w-full p-2 mb-4 border rounded" placeholder="Email" value={user.email} onChange={handleChange} required />
                        <input name="username" className="w-full p-2 mb-4 border rounded" placeholder="Username" value={user.username} onChange={handleChange} required />
                        <input name="password" className="w-full p-2 mb-6 border rounded" type="password" placeholder="Password" value={user.password} onChange={handleChange} required /> */}
                        <div className=' flex gap-3 flex-col'>
                            <button type="submit" disabled={loading} className="text-white text-base rounded-lg w-60 py-[1vh] bg-red-400">
                                {loading ? "Sending OTP..." : "Send OTP"}
                            </button>
                            <p className="text-center mt-4">Already have an account? <Link href="/login" className="text-blue-500 hover:underline">Login</Link></p>
                        </div>
                    </>
                ) : (
                    <div className="flex flex-col gap-4 min-h-[70.3vh] items-center mt-[14vh] pb-[20vh] md:pb-10 ">
                        <div className='flex flex-col gap-1'>
                            <label htmlFor="verification" className='text-sm'>Email verification Code</label>
                            <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' name='verification' value={otp} onChange={e => setOtp(e.target.value)} type="text" placeholder='otp' required />
                        </div>
                        {/* <input className="w-full p-2 mb-4 border rounded" placeholder="Enter OTP" value={otp} onChange={e => setOtp(e.target.value)} required /> */}
                        <div className=' flex gap-3 flex-col'>
                            <button type="submit" disabled={loading} className="text-white text-base rounded-lg w-60 py-[1vh] bg-red-400">
                                {loading ? "Verifying..." : "Create Account"}
                            </button>
                        </div>
                    </div>
                )}
            </form>
            {/* <form onSubmit={step === 1 ? handleSendOtp : handleVerifyAndRegister} className="bg-white p-8 rounded-xl shadow-md w-96">
                <h2 className="text-2xl font-bold mb-6 text-center">{step === 1 ? 'Register' : 'Verify Your Email'}</h2>

                {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                {message && <p className="text-green-500 mb-4 text-center">{message}</p>}

                {step === 1 ? (
                    <>
                        <input name="email" className="w-full p-2 mb-4 border rounded" placeholder="Email" value={user.email} onChange={handleChange} required />
                        <input name="username" className="w-full p-2 mb-4 border rounded" placeholder="Username" value={user.username} onChange={handleChange} required />
                        <input name="password" className="w-full p-2 mb-6 border rounded" type="password" placeholder="Password" value={user.password} onChange={handleChange} required />
                        <button type="submit" disabled={loading} className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 disabled:bg-gray-400">
                            {loading ? "Sending OTP..." : "Send OTP"}
                        </button>
                        <p className="text-center mt-4">Already have an account? <Link href="/login" className="text-blue-500 hover:underline">Login</Link></p>
                    </>
                ) : (
                    <>
                        <input className="w-full p-2 mb-4 border rounded" placeholder="Enter OTP" value={otp} onChange={e => setOtp(e.target.value)} required />
                        <button type="submit" disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:bg-gray-400">
                            {loading ? "Verifying..." : "Create Account"}
                        </button>
                    </>
                )}
            </form> */}
            {/* </div> */}
        </div>
    );
}