"use client"; import { useState } from "react"; import { useRouter } from "next/navigation";
export default function ReviewsClient({ initial }: { initial: any[] }) {
  const [reviews, setReviews] = useState(initial); const [msg, setMsg] = useState(""); const router = useRouter();
  async function act(id: number, action: string) {
    if (action === "delete" && !confirm("Delete this review permanently?")) return;
    const r = await fetch("/api/admin/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, action }) });
    if (!r.ok) { setMsg("Action failed"); return; }
    setReviews((rs) => action === "delete" ? rs.filter((x) => x.id !== id)
      : rs.map((x) => x.id === id ? { ...x, status: action === "approve" ? "Approved" : "Rejected" } : x));
    setMsg(action === "approve" ? "Review approved — now visible on the website ✓" : action === "reject" ? "Review rejected (hidden)" : "Review deleted");
    router.refresh();
  }
  const badge = (s: string) => s === "Approved" ? "bg-green-100 text-green-800" : s === "Rejected" ? "bg-red-100 text-red-800" : "bg-amber-100 text-amber-800";
  return <div className="grid gap-4 max-w-4xl">
    <p className="text-sm text-[#52796f]">Customer reviews arrive as <b>Pending</b>. Only <b>Approved</b> reviews appear on the website. Reject hides a review; Delete removes it permanently.</p>
    {msg && <p className="font-semibold text-green-800">{msg}</p>}
    {reviews.length === 0 && <p className="text-[#52796f] bg-white border border-[#ddd6b8] rounded-3xl p-6">No reviews yet. When a customer submits one, it will appear here for approval.</p>}
    {reviews.map((r) => <article key={r.id} className="bg-white border border-[#ddd6b8] rounded-3xl p-6">
      <div className="flex flex-wrap items-center gap-2">
        <b className="text-[#14532d]">{r.name}</b><span className="text-sm text-[#52796f]">{r.city} · {r.productName}</span>
        <span className="text-[#e8a81c] font-bold">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)} {r.rating}/5</span>
        <span className={`ml-auto text-xs font-bold px-3 py-1 rounded-full ${badge(r.status)}`}>{r.status}</span>
      </div>
      <p className="mt-3 text-[#1b4332] leading-relaxed">{r.text}</p>
      <p className="text-xs text-[#52796f] mt-2">{r.createdAt}</p>
      <div className="flex flex-wrap gap-2 mt-4">
        {r.status !== "Approved" && <button onClick={() => act(r.id, "approve")} className="px-5 py-2.5 rounded-full font-bold text-sm bg-[#1faa55] text-white">Approve</button>}
        {r.status !== "Rejected" && <button onClick={() => act(r.id, "reject")} className="px-5 py-2.5 rounded-full font-bold text-sm bg-white border border-[#c9bd8f] text-[#1b4332]">Reject</button>}
        <button onClick={() => act(r.id, "delete")} className="px-5 py-2.5 rounded-full font-bold text-sm bg-red-50 text-red-800 border border-red-200">Delete</button>
      </div>
    </article>)}
  </div>;
}
