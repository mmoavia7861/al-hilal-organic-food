"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Gallery({ images, name, category }: { images: string[]; name: string; category: string }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);
  // Auto-crossfade hint: cycles photos until the visitor interacts; pauses offscreen.
  useEffect(() => {
    if (images.length < 2 || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let visible = true;
    const io = new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; }), { threshold: 0.25 });
    if (boxRef.current) io.observe(boxRef.current);
    const t = setInterval(() => { if (visible && !document.hidden) setActive((a) => (a + 1) % images.length); }, 3400);
    return () => { clearInterval(t); io.disconnect(); };
  }, [images.length, paused]);
  const src = images[active] || images[0];
  return (
    <div ref={boxRef} onPointerDown={() => setPaused(true)}>
      <div className="pf-imgbox relative aspect-[4/5] rounded-3xl overflow-hidden border border-[#ddd6b8] shadow-sm">
        <Image key={src} src={src} alt={name} fill priority={active === 0} sizes="(max-width:1024px) 100vw, 50vw" className="ah-gallery-img object-contain" />
        <span className="ah-bob absolute top-4 left-4 bg-[#14532d] text-[#ffe9bd] text-xs font-bold px-3 py-1.5 rounded-full">Free Delivery</span>
        <span className="ah-bob-2 absolute top-4 right-4 bg-[#a87b12] text-white text-xs font-bold px-3 py-1.5 rounded-full">{category}</span>
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-3 mt-3">
          {images.map((g, i) => (
            <button key={g + i} onClick={() => { setActive(i); setPaused(true); }} aria-label={`${name} photo ${i + 1}`} aria-pressed={i === active}
              className={`ah-thumb pf-imgbox relative aspect-[4/5] rounded-2xl overflow-hidden border-2 ${i === active ? "border-[#a87b12]" : "border-transparent opacity-75 hover:opacity-100"}`}>
              <Image src={g} alt={`${name} photo ${i + 1}`} fill sizes="25vw" className="object-contain" />
            </button>
          ))}
        </div>
      )}
      {images.length > 1 && (
        <div className="flex justify-center gap-1.5 mt-3" aria-hidden>
          {images.map((g, i) => <span key={g + i} className={`ah-dot ${i === active ? "ah-dot-on" : ""}`} />)}
        </div>
      )}
      <div className="reveal grid grid-cols-3 gap-2 mt-4 text-center text-xs sm:text-[13px] font-semibold text-[#1b4332]">
        <p className="bg-white border border-[#ddd6b8] rounded-xl px-2 py-2.5">Pehle order check karein<br /><span className="font-normal text-[#52796f]" lang="ur" dir="rtl">پہلے اپنا آرڈر چیک کریں</span></p>
        <p className="bg-white border border-[#ddd6b8] rounded-xl px-2 py-2.5">Pasand na aaye to<br />paisay wapas</p>
        <p className="bg-white border border-[#ddd6b8] rounded-xl px-2 py-2.5">Pure – Natural<br />Quality</p>
      </div>
    </div>
  );
}
