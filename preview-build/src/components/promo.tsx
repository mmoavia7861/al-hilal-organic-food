"use client";
import { useEffect, useRef, useState } from "react";
import { Tag, X } from "lucide-react";
import { rs } from "./ui";

/** Promo field shared by cart + checkout. Persists code in localStorage pf_promo,
 *  always re-validates on the server whenever the subtotal changes. */
export default function PromoField({ subtotal, onDiscount }: { subtotal: number; onDiscount: (d: number, code: string) => void }) {
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState<{ code: string; discount: number } | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  const cb = useRef(onDiscount); cb.current = onDiscount;

  async function validate(c: string, sub: number, quiet = false) {
    if (!c.trim()) return;
    if (window.location.hostname.endsWith("github.io")) {
      // Static preview: no server to validate; code goes with the WhatsApp order.
      const code2 = c.trim().toUpperCase();
      localStorage.setItem("pf_promo", JSON.stringify({ code: code2 }));
      cb.current(0, code2);
      if (!quiet) setMsg(`Promo code ${code2} added — it will be verified when you send your WhatsApp order.`);
      return;
    }
    setBusy(true);
    try {
      const r = await fetch("/api/promo/validate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ code: c, subtotal: sub }) });
      const d = await r.json();
      if (r.ok && d.ok) {
        setApplied({ code: d.code, discount: d.discount });
        localStorage.setItem("pf_promo", JSON.stringify({ code: d.code }));
        cb.current(d.discount, d.code);
        if (!quiet) setMsg(`Promo applied: ${d.code} — you save ${rs(d.discount)} ✓`);
      } else {
        setApplied(null); cb.current(0, "");
        localStorage.removeItem("pf_promo");
        if (!quiet) setMsg(d.error || "This promo code is not valid.");
      }
    } catch { if (!quiet) setMsg("Could not check the promo code. Please try again."); }
    setBusy(false);
  }

  // Restore saved code on mount, re-validate when subtotal changes.
  useEffect(() => {
    let saved = "";
    try { saved = JSON.parse(localStorage.getItem("pf_promo") || "{}").code || ""; } catch {}
    if (saved && subtotal > 0) { setCode(saved); validate(saved, subtotal, true); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => { if (applied && subtotal > 0) validate(applied.code, subtotal, true); /* eslint-disable-next-line */ }, [subtotal]);

  function remove() {
    setApplied(null); setCode(""); setMsg("");
    localStorage.removeItem("pf_promo"); cb.current(0, "");
  }

  return (
    <div className="mt-4">
      <label className="text-sm font-semibold text-[#14532d] flex items-center gap-1.5" htmlFor="pf-promo-input"><Tag size={15} className="text-[#a87b12]" /> Promo Code (if you have one)</label>
      {applied ? (
        <p className="mt-2 flex items-center justify-between gap-2 bg-green-50 border border-green-200 text-green-900 rounded-2xl px-4 py-3 font-semibold text-sm">
          <span>{applied.code} — {rs(applied.discount)} discount applied ✓</span>
          <button type="button" onClick={remove} aria-label="Remove promo" className="shrink-0 p-1 hover:text-red-700"><X size={17} /></button>
        </p>
      ) : (
        <div className="mt-2 flex gap-2">
          <input id="pf-promo-input" value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} placeholder="Enter code"
            className="flex-1 min-w-0 border border-[#c9bd8f] rounded-full px-4 py-2.5 bg-white uppercase" autoComplete="off" />
          <button type="button" disabled={busy || !code.trim()} onClick={() => validate(code, subtotal)}
            className="ah-btn shrink-0 bg-[#14532d] hover:bg-[#1b4332] disabled:opacity-50 text-white font-bold px-5 py-2.5 rounded-full">Apply</button>
        </div>
      )}
      {msg && <p className={`mt-2 text-sm font-semibold ${applied ? "text-green-800" : "text-red-700"}`} role="status">{msg}</p>}
    </div>
  );
}
