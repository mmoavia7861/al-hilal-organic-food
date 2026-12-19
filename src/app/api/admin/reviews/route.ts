import { NextResponse } from "next/server"; import { setReviewStatus, deleteReview } from "@/lib/db"; import { isAdmin } from "@/lib/auth";
export async function POST(req: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id, action } = await req.json();
  if (!id || !["approve", "reject", "delete"].includes(action)) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  if (action === "delete") deleteReview(Number(id));
  else setReviewStatus(Number(id), action === "approve" ? "Approved" : "Rejected");
  return NextResponse.json({ ok: true });
}
