import { getPrismaClient } from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  const categories = await getPrismaClient().category.findMany({
    orderBy: { name: "asc" },
  });

  return NextResponse.json(categories);
}

export async function POST(req: Request) {
  const { name } = await req.json();

  const category = await getPrismaClient().category.create({
    data: { name },
  });

  return NextResponse.json(category);
}

