"use client";
import { useState } from "react";
import { Star, MessageCircle, BadgeCheck } from "lucide-react";
import { waLink } from "@/lib/site";

export type ReviewItem = { id: number; name: string; city: string; productName: string; rating: number; text: string; createdAt: string };
type Prod = { slug: string; name: string };

function Stars({ value, size = 18 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} className={i <= Math.round(value) ? "fill-[#e8a81c] text-[#e8a81c]" : "text-[#d9c39a]"} />
      ))}
    </span>
  );
}

export function GoogleG({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.7-.4-3.9z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 8 3l5.7-5.7C34.3 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.6l6.2 5.2C41 35.4 44 30.2 44 24c0-1.3-.1-2.7-.4-3.9z" />
    </svg>
  );
}

export default function ReviewsSection({ reviews, products, googleUrl, fixedProduct }: {
  reviews: ReviewItem[]; products: Prod[]; googleUrl: string; fixedProduct?: Prod;
}) {
  const [rating, setRating] = useState(5);
  const [hover, setHover] = useState(0);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  async function submit(e: any) {
    e.preventDefault();
    const f = new FormData(e.target);
    const data = {
      name: String(f.get("name") || "").trim(),
      city: String(f.get("city") || "").trim(),
      productSlug: fixedProduct ? fixedProduct.slug : String(f.get("productSlug") || ""),
      rating,
      text: String(f.get("text") || "").trim(),
    };
    const productName = fixedProduct?.name || products.find((p) => p.slug === data.productSlug)?.name || "AL HILAL ORGANIC FOOD";
    const waMsg = `Assalam o Alaikum! Mera review:\nNaam: ${data.name}\nShehar: ${data.city}\nProduct: ${productName}\nRating: ${"★".repeat(rating)} (${rating}/5)\nReview: ${data.text}`;
    setBusy(true); setMsg("");
    try {
      const r = await fetch("/api/reviews", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (r.ok) {
        setMsg("Shukriya! Aap ka review mil gaya hai. Check honay ke baad website par nazar aayega. ✓");
        e.target.reset(); setRating(5);
      } else if (r.status === 404 || r.status === 405) {
        // Static preview: no backend — honest WhatsApp route
        setMsg("Is preview par review WhatsApp se bheja jata hai — WhatsApp khul raha hai, bas Send kar dein.");
        window.open(waLink(waMsg), "_blank");
      } else {
        const d = await r.json().catch(() => ({}));
        setMsg(d.error || "Review nahi gaya — naam, shehar aur review theek se likhein.");
      }
    } catch {
      setMsg("Online form nahi chala — review WhatsApp se bhej dein, WhatsApp khul raha hai.");
      window.open(waLink(waMsg), "_blank");
    }
    setBusy(false);
  }

  const inp = "w-full border border-[#d9c39a] rounded-2xl px-4 py-3 bg-white text-[#4a2c14] placeholder:text-[#b39a6d] focus:outline-none focus:ring-2 focus:ring-[#e8b34b]";

  return (
    <section className="max-w-7xl mx-auto px-4 mt-20" id="reviews">
      <div className="text-center reveal">
        <p className="tracking-[.25em] text-[#b97a1e] font-bold text-xs uppercase">Customer Reviews</p>
        <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4a2c14] mt-2">Gahak Kya Kehte Hain</h2>
        <p className="text-2xl text-[#8a5a1d] mt-2" dir="rtl" lang="ur">آپ کی رائے، ہماری پہچان</p>
        {reviews.length > 0 ? (
          <p className="mt-3 flex items-center justify-center gap-2 text-[#6b4a26]">
            <Stars value={avg} size={20} /> <b>{avg.toFixed(1)}/5</b> · {reviews.length} approved review{reviews.length === 1 ? "" : "s"}
          </p>
        ) : (
          <p className="mt-3 text-[#6b4a26] max-w-xl mx-auto">Abhi pehle reviews ka intezar hai — pehla review aap likhein. Hum jhootay reviews nahi lagate; jo review aayega, wahi nazar aayega.</p>
        )}
      </div>

      {/* Google Reviews card */}
      <div className="reveal ah-card mt-9 bg-white border border-[#ecdcc0] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
        <span className="w-16 h-16 shrink-0 rounded-full bg-[#fbf0d8] grid place-items-center"><GoogleG size={34} /></span>
        <div className="flex-1">
          <h3 className="font-serif font-bold text-xl text-[#4a2c14]">Google Reviews</h3>
          <p className="text-sm text-[#7a5c38] mt-1 leading-relaxed">Google par hamaray reviews parhein — aur agar aap ne hamari product istemaal ki hai to Google par apna review bhi dein. Aap ki raaye doosray gahakon ki madad karegi.</p>
        </div>
        <div className="flex flex-col gap-2 w-full sm:w-auto">
          <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="ah-btn inline-flex items-center justify-center gap-2 bg-[#4a2c14] hover:bg-[#5b3a1a] text-white font-bold px-6 py-3.5 rounded-full">
            <GoogleG size={20} /> Google par Reviews Parhein
          </a>
          <a href={googleUrl} target="_blank" rel="noopener noreferrer" className="ah-btn inline-flex items-center justify-center gap-2 bg-white border-2 border-[#d9c39a] hover:bg-[#fff6e6] text-[#4a2c14] font-bold px-6 py-3 rounded-full">
            <Star size={18} className="fill-[#e8a81c] text-[#e8a81c]" /> Review Us on Google
          </a>
        </div>
      </div>

      {reviews.length > 0 && (
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          {reviews.slice(0, 9).map((r) => (
            <article key={r.id} data-tilt-card className="reveal ah-card ah-tilt bg-white rounded-3xl border border-[#ecdcc0] p-6">
              <Stars value={r.rating} />
              <p className="text-[#5b3a1a] mt-3 leading-relaxed text-[15px]">“{r.text}”</p>
              <p className="mt-4 font-bold text-[#4a2c14] flex items-center gap-1.5">{r.name} <BadgeCheck size={16} className="text-[#1faa55]" /></p>
              <p className="text-xs text-[#7a5c38] mt-0.5">{r.city} · {r.productName}</p>
            </article>
          ))}
        </div>
      )}

      {/* Write a review */}
      <div className="reveal ah-card mt-4 bg-[#fbf0d8] border border-[#ecdcc0] rounded-3xl p-6 sm:p-8">
        <h3 className="font-serif font-bold text-2xl text-[#4a2c14]">Review Likhein <span className="text-base font-sans font-semibold text-[#8a5a1d]">/ Write a Review</span></h3>
        <p className="text-sm text-[#7a5c38] mt-1">Product istemaal kiya hai? Apna asal tajurba likhein. Review pehle check hoga, phir website par nazar aayega.</p>
        <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4 mt-5">
          <input name="name" required minLength={2} maxLength={60} placeholder="Aap ka naam *" className={inp} />
          <input name="city" required minLength={2} maxLength={60} placeholder="Shehar (City) *" className={inp} />
          {!fixedProduct && (
            <select name="productSlug" className={inp} defaultValue="">
              <option value="">Product chunein (optional)</option>
              {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            </select>
          )}
          <div className="flex items-center gap-2 bg-white border border-[#d9c39a] rounded-2xl px-4 py-2">
            <span className="text-sm font-semibold text-[#5b3a1a] mr-1">Rating:</span>
            {[1, 2, 3, 4, 5].map((i) => (
              <button type="button" key={i} aria-label={`${i} star`} onClick={() => setRating(i)}
                onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(0)} className="p-0.5 transition-transform hover:scale-125">
                <Star size={26} className={i <= (hover || rating) ? "fill-[#e8a81c] text-[#e8a81c]" : "text-[#d9c39a]"} />
              </button>
            ))}
            <b className="text-[#4a2c14]">{rating}/5</b>
          </div>
          <textarea name="text" required minLength={5} maxLength={800} rows={3} placeholder="Apna review likhein… *" className={`${inp} sm:col-span-2`} />
          <div className="sm:col-span-2 flex flex-col sm:flex-row items-center gap-3">
            <button disabled={busy} className="ah-btn w-full sm:w-auto bg-[#b97a1e] hover:bg-[#9c6413] disabled:opacity-60 text-white font-bold px-8 py-3.5 rounded-full">
              {busy ? "Bhej raha hai…" : "Review Bhejein"}
            </button>
            <a href={waLink("Assalam o Alaikum! Main apna review dena chahta hun.")} target="_blank" rel="noopener noreferrer"
              className="ah-btn inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-[#1faa55] hover:bg-[#178a44] text-white font-bold px-6 py-3.5 rounded-full">
              <MessageCircle size={18} /> WhatsApp par Review Dein
            </a>
          </div>
          {msg && <p className="sm:col-span-2 font-semibold text-[#5b3a1a] bg-white border border-[#ecdcc0] rounded-2xl px-4 py-3">{msg}</p>}
        </form>
      </div>
    </section>
  );
}
