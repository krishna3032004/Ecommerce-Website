"use client";
import { useState, useContext } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { UserContext } from "@/context/UserContext";
import { jwtDecode } from "jwt-decode";

export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const router = useRouter();
    const { setUser } = useContext(UserContext);
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");

        try {
            const res = await fetch("/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.message || "Something went wrong");
            }

            // Save the token to local storage
            localStorage.setItem("token", data.token);

            // Decode the token to get user data and update the context
            const decoded = jwtDecode(data.token);
            setUser(decoded);

            // Redirect to the home page or dashboard
            router.push("/");
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div>
            <div className='text-white container mx-auto pt-32 md:pt-20 '>
                <h1 className='text-center font-semibold text-3xl text-black'>Log In</h1>
            </div>
            <form onSubmit={handleLogin} className="flex flex-col gap-4 min-h-[70.3vh] items-center mt-[5vh] pb-[20vh] md:pb-10 ">
                {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                <div className='flex flex-col gap-1'>
                    <label htmlFor="email" className='text-sm'>E-mail</label>
                    <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' name='email' value={email} onChange={(e) => setEmail(e.target.value)} type="text" placeholder='john@gmail.com' />
                </div>
                <div className='flex flex-col gap-1'>
                    <label htmlFor="password" className='text-sm'>Password</label>
                    <div className="relative mb-6">
                        <input className='outline-none border-2 border-gray-200 rounded-lg p-[1vw] w-60' name='password' value={password} onChange={(e) => setPassword(e.target.value)} type={showPassword ? "text" : "password"} placeholder='Enter your password' />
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
                <div className='flex gap-3 flex-col'>
                    {/* <div className='text-red-600'>{message}</div> */}
                    <Link href="/forgot-password" className='text-sm underline cursor-pointer'  >Forgot Password?</Link>
                    <button type="submit" className='text-white text-base rounded-lg w-60 py-[1vh] bg-red-400'>Login</button>
                    <Link href="/register" className='text-sm underline cursor-pointer'>{"Don't have an account?"}</Link>
                </div>
            </form>
            {/* <div className="flex justify-center items-center min-h-screen bg-gray-100">
                <form
                    onSubmit={handleLogin}
                    className="bg-white p-8 rounded-xl shadow-md w-96"
                >
                    <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>
                    {error && <p className="text-red-500 mb-4 text-center">{error}</p>}
                    <input
                        className="w-full p-2 mb-4 border rounded"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <input
                        className="w-full p-2 mb-6 border rounded"
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <p className="text-center mt-2">
                        <Link href="/forgot-password" className="text-sm text-blue-500 hover:underline">
                            Forgot Password?
                        </Link>
                    </p>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
                    >
                        Login
                    </button>
                    <p className="text-center mt-4">
                        Don't have an account?{" "}
                        <Link href="/register" className="text-blue-500 hover:underline">
                            Register
                        </Link>
                    </p>
                </form>
            </div> */}
        </div>
    );
}