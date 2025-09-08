// import { NextResponse } from "next/server";
// import jwt from "jsonwebtoken";

// export function middleware(req) {
//   const token = req.headers.get("authorization")?.split(" ")[1]; // Bearer TOKEN

//   if (!token) {
//     return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
//   }

//   try {
//     jwt.verify(token, process.env.JWT_SECRET || "secretkey");
//     return NextResponse.next();
//   } catch {
//     return NextResponse.json({ message: "Invalid token" }, { status: 403 });
//   }
// }

// export const config = {
//   matcher: ["/api/protected/:path*"], // Protect these routes
// };










import { NextResponse } from "next/server";
import { jwtVerify } from 'jose';

const secret = new TextEncoder().encode(process.env.JWT_SECRET);

export async function middleware(req) {
  const token = req.headers.get("authorization")?.split(" ")[1];

  if (!token) {
    return NextResponse.json({ message: "Authentication token missing" }, { status: 401 });
  }

  try {
    const { payload } = await jwtVerify(token, secret);
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set('X-User-Id', payload.id);
    
    return NextResponse.next({ request: { headers: requestHeaders } });
  } catch (err) {
    return NextResponse.json({ message: "Invalid or expired token" }, { status: 403 });
  }
}

export const config = {
  // Sirf /api/cart se shuru hone wale routes ko protect karo
  matcher: ["/api/cart/:path*"], 
};