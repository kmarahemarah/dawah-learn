import { getPrismaClient } from "@/lib/db";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const { password } = await req.json();
  if (password !== process.env.ADMIN_PASSWORD) {
    return new Response("Unauthorized", { status: 401 });
  }
  
  (await cookies()).set("admin_session", "true", {
    httpOnly: true,
    secure: true,
    sameSite: "strict",
    path: "/",
  });
  
  const card=await getPrismaClient().card.create({
    data:{
      tittle: 'untittled',
      description: 'no description',
      category: 'general',
      linkes: 'no links',
      imageUrl: 'no image',
  
    }
  })

  return Response.json({ success: true, cardId: card.cardid });

}
