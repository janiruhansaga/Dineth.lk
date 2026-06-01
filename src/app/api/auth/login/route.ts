import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

function hashPassword(password: string) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();
    
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    let user = await prisma.user.findUnique({
      where: { email },
    });

    // DEMO PURPOSE: Auto-create admin if it doesn't exist
    if (!user && email === "admin@ecowaste.lk" && password === "password123") {
      user = await prisma.user.create({
        data: {
          email,
          passwordHash: hashPassword(password),
          role: "ADMIN"
        }
      });
    }

    if (!user || user.passwordHash !== hashPassword(password)) {
      return NextResponse.json(
        { error: "Invalid credentials" },
        { status: 401 }
      );
    }

    // In a production app, use proper JWT or NextAuth.js
    // For this scope, we set a simple secure HTTP-only cookie
    const response = NextResponse.json({ success: true }, { status: 200 });
    
    // Set a dummy session cookie
    response.cookies.set({
      name: "admin_session",
      value: user.id,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      path: "/",
      maxAge: 60 * 60 * 24 * 7, // 1 week
    });

    return response;
  } catch (error: any) {
    console.error("Login error (forced recompile):", error);
    return NextResponse.json(
      { error: "Internal server error", details: error.message, stack: error.stack },
      { status: 500 }
    );
  }
}
