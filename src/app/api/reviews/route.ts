import { NextResponse } from "next/server"; import { z } from "zod"; import { createReview } from "@/lib/db";
const S = z.object({
  name: z.string().trim().min(2).max(60),
  city: z.string().trim().min(2).max(60),
  productSlug: z.string().trim().max(80).optional().default(""),
  rating: z.number().int().min(1).max(5),
  text: z.string().trim().min(5).max(800),
});
const hits = new Map<string, number[]>();
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60 * 60 * 1000);
  if (recent.length >= 3) return NextResponse.json({ error: "Bohat zyada reviews bhej diye hain — thodi dair baad try karein ya WhatsApp par bhejein." }, { status: 429 });
  try {
    const body = S.parse(await req.json());
    if (/https?:\/\/|www\./i.test(body.text)) return NextResponse.json({ error: "Review mein link na likhein." }, { status: 400 });
    const id = createReview(body);
    recent.push(now); hits.set(ip, recent);
    return NextResponse.json({ ok: true, id, status: "Pending" });
  } catch (e: any) {
    return NextResponse.json({ error: e?.issues ? "Naam, shehar, rating aur review theek se likhein." : (e.message || "Review failed") }, { status: 400 });
  }
}
