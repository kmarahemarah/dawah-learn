import { getPrismaClient } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
  req: Request,
  context: { params: { cardid: string } }
) {
  try {
    const values = await req.json();
    const  cardid  = await context.params.cardid;

    if (!cardid) {
      return new NextResponse("Card ID missing", { status: 400 });
    }

    const card = await getPrismaClient().card.update({
      where: { cardid },
      data: values,
    });

    return NextResponse.json({ card });
  } catch (err) {
    console.error(err);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
