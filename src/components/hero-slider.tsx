"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export type HeroSlide = { src: string; alt: string };

export const DEFAULT_HERO_SLIDES: HeroSlide[] = [
  { src: "/images/pure-honey.jpg", alt: "PashaFood Small Bee Honey jar" },
  { src: "/images/hero-honey-jars.jpg", alt: "PashaFood honey jars, fresh stock" },
  { src: "/images/hero-honeycomb-red.jpg", alt: "Fresh honeycombs" },
  { src: "/images/hero-nuts-honey.jpg", alt: "Nuts Honey jar with almonds and walnuts" },
  { src: "/images/hero-desi-ghee.jpg", alt: "Pure Desi Ghee jar" },
  { src: "/images/hero-shilajit.jpg", alt: "Pure Shilajit jars" },
  { src: "/images/hero-honeycomb-bucket.jpg", alt: "Honeycombs fresh from the hive" },
];
export const DEFAULT_HERO_INTERVAL = 4; // seconds

function normalize(src: string) {
  // Preview admin stores ../images/... ; hero lives at site root.
  return src.replace(/^\.\.\//, "/").replace(/^images\//, "/images/");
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
    initialSlides?.length ? initialSlides : DEFAULT_HERO_SLIDES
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
        setSlides(hero.slides.map((s: any) => ({ src: normalize(String(s.src || "")), alt: String(s.alt || "PashaFood") })).filter((s: HeroSlide) => s.src));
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

  return (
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
  );
}
