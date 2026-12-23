"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useCart } from "./cart";
import { rs } from "./ui";
import { waLink } from "@/lib/site";
import { MessageCircle, ShoppingCart, Truck, ShieldCheck, PackageCheck } from "lucide-react";

export default function BuyBox({ p }: { p: any }) {
  const { add } = useCart();
  const [vi, setVi] = useState(0);
  const [qty, setQty] = useState(1);
  const [msg, setMsg] = useState("");
  const [showBar, setShowBar] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  useEffect(() => {
    document.documentElement.classList.add("has-sticky-bar");
    const on = () => setShowBar(window.scrollY > 620);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); document.documentElement.classList.remove("has-sticky-bar"); };
  }, []);
  const addToCart = () => { add({ slug: p.slug, name: p.name, image: p.image, variantLabel: v.label, price: v.price, qty }); setMsg("Cart mein add ho gaya ✓"); };
  const v = p.variants[vi];
  return (
    <div>
      <p className="text-[15px] text-[#52796f]">
        Price:{" "}
        <span key={v.price} className="ah-price-pop text-3xl font-extrabold text-[#14532d] align-middle" data-testid="price">{rs(v.price)}</span>{" "}
        <span className="font-medium">/ {v.label}</span>
      </p>
      <p className="mt-3 bg-[#f3ecd7] border border-[#ddd6b8] rounded-xl px-4 py-3 font-semibold text-[#1b4332] flex items-center gap-2 text-sm sm:text-base">
        <Truck className="text-[#a87b12] shrink-0" size={20} />
        Free Home Delivery — Pay When You Receive (COD)
      </p>

      <p className="font-semibold mt-6 mb-2 text-[#14532d]">Size chunein:</p>
      <div className="flex gap-2 flex-wrap">
        {p.variants.map((x: any, i: number) => (
          <button key={x.label} onClick={() => setVi(i)} aria-pressed={i === vi}
            className={`ah-pill px-5 py-2.5 rounded-full border-2 font-semibold ${i === vi ? "bg-[#14532d] text-white border-[#14532d]" : "border-[#c9bd8f] text-[#1b4332] hover:border-[#a87b12] bg-white"}`}>
            {x.label} — {rs(x.price)}
          </button>
        ))}
      </div>

      <div className="flex gap-3 mt-6">
        <div className="flex items-center border-2 border-[#c9bd8f] rounded-full bg-white overflow-hidden shrink-0">
          <button aria-label="Kam" className="w-11 h-full min-h-[52px] text-xl font-bold text-[#1b4332] hover:bg-[#f7f3e2]" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
          <b key={qty} className="ah-qty w-8 text-center" aria-label="Quantity">{qty}</b>
          <button aria-label="Zyada" className="w-11 h-full min-h-[52px] text-xl font-bold text-[#1b4332] hover:bg-[#f7f3e2]" onClick={() => setQty(qty + 1)}>+</button>
        </div>
        <button
          onClick={addToCart}
          className={`ah-btn ah-pulse-glow flex-1 ${msg ? "ah-added " : ""}bg-[#a87b12] hover:bg-[#8a6508] text-white font-bold rounded-full py-3.5 px-4 flex justify-center items-center gap-2`}>
          <ShoppingCart size={20} /> Add to Cart — {rs(v.price * qty)}
        </button>
      </div>
      <a target="_blank"
        href={waLink(`Assalam o Alaikum! Mujhe order karna hai:\n${p.name} (${v.label}) x ${qty} = ${rs(v.price * qty)}\nFree delivery + COD`)}
        className="ah-btn mt-3 w-full bg-[#1faa55] hover:bg-[#178a44] text-white font-bold rounded-full py-3.5 flex justify-center items-center gap-2">
        <MessageCircle size={20} /> WhatsApp par Order Karein
      </a>
      {msg && <p className="mt-3 text-green-800 font-semibold text-sm">{msg} <Link className="underline" href="/cart">Cart dekhein</Link></p>}

      <div className="reveal grid grid-cols-3 gap-2 mt-6 text-center">
        {[
          [PackageCheck, "Check first,", "then pay"],
          [ShieldCheck, "Money-back", "guarantee"],
          [Truck, "Free delivery", "all Pakistan"],
        ].map(([Icon, a, b]: any) => (
          <div key={a} className="ah-card bg-white border border-[#ddd6b8] rounded-2xl px-2 py-3">
            <Icon className="mx-auto text-[#a87b12]" size={22} />
            <p className="text-xs font-semibold text-[#14532d] mt-1.5 leading-tight">{a}<br />{b}</p>
          </div>
        ))}
      </div>

      {p.category === "Honey" && (
        <p className="mt-4 text-[13px] bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-900">
          ⚠ Note: Shahad 1 saal se kam umar bachon ko na dein.
        </p>
      )}
      {/* Sticky mobile buy bar (portal: transformed ancestors would break fixed) */}
      {mounted && createPortal(
      <div className={`ah-sticky-bar lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#fffdf8]/95 backdrop-blur border-t border-[#ddd6b8] px-4 py-3 shadow-[0_-10px_30px_-14px_rgba(74,44,20,.45)] ${showBar ? "ah-show" : ""}`}>
       <div className="ah-sticky-inner flex items-center gap-3 max-w-full">
        <div className="min-w-0">
          <p className="text-[13px] font-bold text-[#14532d] truncate">{p.name}</p>
          <p className="text-sm font-extrabold text-[#14532d]"><span key={v.price} className="ah-price-pop">{rs(v.price * qty)}</span> <span className="text-[11px] font-medium text-[#52796f]">/ {v.label} · COD</span></p>
        </div>
        <button onClick={addToCart} className="ah-btn ah-pulse-glow ml-auto shrink-0 bg-[#a87b12] hover:bg-[#8a6508] text-white font-bold rounded-full px-4 sm:px-6 py-3 text-[15px] flex items-center gap-2">
          <ShoppingCart size={18} /> Add — {rs(v.price * qty)}
        </button>
       </div>
      </div>, document.body)}
    </div>
  );
}
