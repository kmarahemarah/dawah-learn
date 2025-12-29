import { NextRequest, NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/db";
import fs from "fs";
import path from "path";

export async function POST(req: NextRequest, { params }: { params: { cardid: string } }) {
  try {
    const cardid = params.cardid;

    const formData = await req.formData();
    const file = formData.get("image") as File;

    if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });

    // path لحفظ الصورة
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

    const filePath = path.join(uploadsDir, file.name);
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    // حفظ path في DB
    const prisma = getPrismaClient();
    await prisma.card.update({
      where: { cardid },
      data: { imageUrl: `/uploads/${file.name}` },
    });

    return NextResponse.json({ url: `/uploads/${file.name}` });
  } catch (err) {
    console.log(err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
