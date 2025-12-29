import { NextResponse } from "next/server";
import { getPrismaClient } from "@/lib/db";

// ...existing code...
export async function PATCH(
  req: Request,
  context: { params: { cardid: string } }
) {
  const { params } = await context;
  const cardId = params.cardid;
  const { categoryId } = await req.json();

  const card = await getPrismaClient().card.update({
    where: { cardid: cardId },
    data: { categoryId },
  });

  return NextResponse.json(card);
}