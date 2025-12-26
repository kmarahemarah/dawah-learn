// ...existing code...
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function DELETE() {

  (await cookies()).delete({
    name: "admin_session",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return NextResponse.json({ success: true });
}
// ...existing code...