import { NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/db";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export async function POST(req: Request) {
  const { password } = await req.json();
  const prisma = getPrismaClient();
  const admin = await prisma.admin.findFirst();
  if (!admin) return NextResponse.json({ error: "No admin found" }, { status: 404 });

  const isValid = await bcrypt.compare(password, admin.password);
  if (!isValid) return NextResponse.json({ error: "Invalid password" }, { status: 401 });

  const token = jwt.sign({ role: "admin" }, process.env.JWT_SECRET || "change_this", {
    expiresIn: "7d",
  });

  const res = NextResponse.json({ ok: true }); // JSON
  res.cookies.set("admin_token", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // <-- Add this line (7 days in seconds)
  });

  return res;
}
