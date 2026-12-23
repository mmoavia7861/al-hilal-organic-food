"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

export type HeroSlide = { src: string; alt: string; name?: string; price?: number; unit?: string; href?: string };

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  { src: "/images/pure-honey.jpg", alt: "PashaFood Small Bee Honey jar", name: "Small Bee Honey (Export Quality)", price: 2000, unit: "500g", href: "/product/small-bee-honey" },
  { src: "/images/hero-honey-jars.jpg", alt: "PashaFood honey jars, fresh stock", name: "Small Bee Honey (Export Quality)", price: 2000, unit: "500g", href: "/product/small-bee-honey" },
  { src: "/images/hero-honeycomb-red.jpg", alt: "Fresh honeycombs", name: "Small Bee Honey (Export Quality)", price: 2000, unit: "500g", href: "/product/small-bee-honey" },
  { src: "/images/hero-nuts-honey.jpg", alt: "Nuts Honey jar with almonds and walnuts", name: "Nuts Honey", price: 2100, unit: "500g", href: "/product/nuts-honey" },
  { src: "/images/hero-desi-ghee.jpg", alt: "Pure Desi Ghee jar", name: "Pure Desi Ghee", price: 1500, unit: "500g", href: "/product/desi-ghee" },
  { src: "/images/hero-shilajit.jpg", alt: "Pure Shilajit jars", name: "Pure Shilajit", price: 1000, unit: "10g", href: "/product/shilajit" },
  { src: "/images/hero-honeycomb-bucket.jpg", alt: "Honeycombs fresh from the hive", name: "Big Bee Honey", price: 1300, unit: "500g", href: "/product/big-bee-honey" },
];
export const DEFAULT_HERO_INTERVAL = 4; // seconds

function normalize(src: string) {
  // Preview admin stores ../images/... ; hero lives at site root.
  return src.replace(/^\.\.\//, "/").replace(/^images\//, "/images/");
}
// Fill chip fields (name/price/unit/link) from defaults for slides saved
// before the price chip existed; admin-edited values always win.
export function withChipDefaults(s: any): HeroSlide {
  const src = normalize(String(s?.src || ""));
  const d = DEFAULT_HERO_SLIDES.find((x) => x.src === src);
  return {
    src,
    alt: String(s?.alt || d?.alt || "PashaFood"),
    name: String(s?.name || d?.name || s?.alt || "PashaFood"),
    price: Number(s?.price) > 0 ? Number(s.price) : (d?.price || 0),
    unit: String(s?.unit || d?.unit || ""),
    href: String(s?.href || d?.href || "/shop"),
  };
}

/** Hero image slider: auto-slides every `interval` seconds (default 4),
 *  crossfade, dots + arrows, pause on hover/touch, swipe on mobile.
 *  Preview build passes useLocalOverride so the preview admin panel
 *  (localStorage) controls the slides on the same browser. */
export default function HeroSlider({
  slides: initialSlides = DEFAULT_HERO_SLIDES,
  interval: initialInterval = DEFAULT_HERO_INTERVAL,
  useLocalOverride = false,
}: {
  slides?: HeroSlide[];
  interval?: number;
  useLocalOverride?: boolean;
}) {
  const [slides, setSlides] = useState<HeroSlide[]>(
    (initialSlides?.length ? initialSlides : DEFAULT_HERO_SLIDES).map(withChipDefaults)
  );
  const [intervalSec, setIntervalSec] = useState(
    Number(initialInterval) > 0 ? Number(initialInterval) : DEFAULT_HERO_INTERVAL
  );
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);

  // Preview admin override (same browser localStorage)
  useEffect(() => {
    if (!useLocalOverride) return;
    try {
      const db = JSON.parse(localStorage.getItem("pashafood_admin_v1") || "null");
      const hero = db?.hero;
      if (hero?.slides?.length) {
        setSlides(hero.slides.map(withChipDefaults).filter((s: HeroSlide) => s.src));
        if (Number(hero.interval) > 0) setIntervalSec(Number(hero.interval));
      }
    } catch {}
  }, [useLocalOverride]);

  const go = useCallback(
    (d: number) => setIdx((i) => (i + d + slides.length) % slides.length),
    [slides.length]
  );

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), intervalSec * 1000);
    return () => clearInterval(t);
  }, [paused, slides.length, intervalSec, idx]);

  if (!slides.length) return null;
  const cur = Math.min(idx, slides.length - 1);
  const chip = slides[cur];

  return (
   <div className="relative">
    <div
      className="ah-hero-img pf-imgbox relative aspect-[4/5] max-h-[620px] w-full rounded-[2rem] overflow-hidden shadow-xl border-4 border-white select-none"
      data-hero-slider
      data-slide-index={cur}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => { setPaused(true); touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        const x = touchX.current; touchX.current = null;
        setTimeout(() => setPaused(false), 2500);
        if (x === null) return;
        const dx = e.changedTouches[0].clientX - x;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
      }}
    >
      {slides.map((s, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={s.src + i}
          src={s.src}
          alt={s.alt}
          loading={i === 0 ? "eager" : "lazy"}
          draggable={false}
          className="absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ease-in-out"
          style={{ opacity: i === cur ? 1 : 0, pointerEvents: i === cur ? "auto" : "none" }}
        />
      ))}
      {slides.length > 1 && (
        <>
          <button type="button" aria-label="Previous picture" onClick={() => go(-1)}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#14532d] shadow flex items-center justify-center">
            <ChevronLeft size={22} />
          </button>
          <button type="button" aria-label="Next picture" onClick={() => go(1)}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#14532d] shadow flex items-center justify-center">
            <ChevronRight size={22} />
          </button>
          <div className="absolute bottom-3 right-4 z-10 flex gap-1.5 bg-black/25 rounded-full px-2.5 py-1.5">
            {slides.map((_, i) => (
              <button key={i} type="button" aria-label={`Picture ${i + 1}`} onClick={() => setIdx(i)}
                className="rounded-full transition-all"
                style={{ width: i === cur ? 18 : 8, height: 8, background: i === cur ? "#e8b34b" : "rgba(255,255,255,.75)" }} />
            ))}
          </div>
        </>
      )}
    </div>
    <Link key={cur} href={chip.href || "/shop"} data-hero-chip
      aria-label={`${chip.name || "PashaFood"}${chip.price ? `, Rs ${chip.price.toLocaleString("en-PK")} from ${chip.unit}` : ""}, free delivery`}
      className="ah-bob ah-chip-swap absolute -bottom-5 left-4 sm:left-8 z-20 block max-w-[calc(100%-2rem)] bg-white rounded-2xl shadow-lg border border-[#ddd6b8] px-5 py-3.5 hover:border-[#a87b12] transition-colors">
      <p className="text-xs font-bold tracking-wide text-[#52796f] uppercase">{chip.name || "PashaFood"}</p>
      <p className="font-extrabold text-[#14532d] text-lg leading-tight">
        {chip.price ? <>Rs {chip.price.toLocaleString("en-PK")} <span className="text-xs font-medium text-[#52796f]">from {chip.unit} · Free Delivery</span></> : <span className="text-sm">Free Delivery</span>}
      </p>
    </Link>
   </div>
  );
}
