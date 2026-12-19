"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ShoppingCart, Search, Menu, X, Phone, MessageCircle, ShieldCheck, Truck,
  Banknote, PackageCheck, ChevronDown, MapPin, Send,
} from "lucide-react";
import { useCart } from "./cart";
import { SITE, waLink } from "@/lib/site";

export const rs = (n: number) => "Rs " + n.toLocaleString("en-PK");

const NAV = [
  ["Home", "/"],
  ["Shop", "/shop"],
  ["Honey Price", "/honey-price-in-pakistan"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
] as const;

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const marquee = [
    "Free Delivery All Pakistan",
    "Cash on Delivery — Pehle Check, Phir Pay",
    "Money-Back Guarantee",
    "Wholesale + Retail Available",
    `WhatsApp Order: ${SITE.phone}`,
  ];
  return (
    <header className={`ah-header sticky top-0 z-40 shadow-[0_1px_0_#ecdcc0] ${scrolled ? "ah-scrolled" : ""}`}>
      <div className="bg-[#3a2110] text-[#ffe9bd] overflow-hidden py-2 text-xs sm:text-[13px] font-medium">
        <div className="ah-marquee">
          {[0, 1].map((half) => (
            <span key={half} className="flex shrink-0" aria-hidden={half === 1}>
              {marquee.map((t, i) => (
                <span key={i} className="flex items-center whitespace-nowrap">
                  <span className="px-5">{t}</span>
                  <span className="ah-sep text-[#e8b34b]">✦</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
      <div className="bg-[#fffdf8]/95 backdrop-blur">
        <div className="max-w-7xl mx-auto flex items-center gap-3 px-4 py-3">
          <button className="lg:hidden p-2 -ml-2 text-[#4a2c14]" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <Link href="/" className="flex items-center gap-2.5 mr-auto">
            <span className="ah-logo-mark w-11 h-11 rounded-full bg-[#b97a1e] text-white grid place-items-center font-serif font-bold ring-2 ring-[#f0d9a8]">AH</span>
            <span className="leading-tight">
              <span className="block font-serif font-bold text-[#4a2c14] tracking-wide text-lg">AL HILAL</span>
              <span className="block text-[10px] tracking-[.32em] text-[#8a5a1d] font-semibold">ORGANIC FOOD</span>
            </span>
          </Link>
          <nav className="hidden lg:flex gap-7 text-[15px] font-medium text-[#5b3a1a]">
            {NAV.map(([t, h]) => (
              <Link key={h} href={h} className="ah-navlink hover:text-[#b97a1e] py-1 transition-colors">{t}</Link>
            ))}
          </nav>
          <a href={`tel:${SITE.phone}`} className="hidden xl:flex items-center gap-2 text-sm font-bold text-[#4a2c14] ml-4">
            <Phone size={17} className="text-[#b97a1e]" /> {SITE.phone}
          </a>
          <Link href="/search" aria-label="Search" className="ah-iconbtn p-2 text-[#5b3a1a] hover:text-[#b97a1e]"><Search size={21} /></Link>
          <Link href="/cart" aria-label="Cart" className="ah-iconbtn relative p-2 text-[#5b3a1a] hover:text-[#b97a1e]">
            <ShoppingCart size={22} />
            {count > 0 && (
              <span key={count} className="ah-badge absolute -top-0.5 -right-0.5 bg-[#b97a1e] text-white text-[11px] w-5 h-5 rounded-full grid place-items-center font-bold">{count}</span>
            )}
          </Link>
        </div>
        {open && (
          <nav className="ah-mobile-menu lg:hidden border-t border-[#ecdcc0] px-4 py-2 grid bg-[#fffdf8]">
            {[...NAV, ["Track Order", "/track-order"] as const].map(([t, h]) => (
              <Link key={h} href={h} onClick={() => setOpen(false)} className="py-2.5 font-medium text-[#5b3a1a] border-b border-[#f5ead2] last:border-0">{t}</Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

export function NewsletterBand() {
  const [phone, setPhone] = useState("");
  return (
    <section className="reveal bg-[#f5e7cc] border-y border-[#ecdcc0] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4a2c14]">Price aur offers ki khabar sab se pehle</h2>
          <p className="text-[#7a5c38] mt-1 text-sm sm:text-base">Apna WhatsApp number bhejein — nayi price list aur wholesale rates seedha aap tak. Spam bilkul nahi.</p>
        </div>
        <form
          className="flex gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(waLink(`Assalam o Alaikum! Mujhe AL HILAL ki price list aur offers chahiye. Mera number: ${phone || "(yehi number)"}`), "_blank");
          }}
        >
          <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="Apna WhatsApp number likhein" aria-label="WhatsApp number"
            className="flex-1 min-w-0 bg-white border border-[#d9c39a] rounded-full px-5 py-3.5 text-[#4a2c14]" />
          <button className="ah-btn bg-[#4a2c14] hover:bg-[#5b3a1a] text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2 shrink-0">
            <Send size={17} /> Bhejein
          </button>
        </form>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <>
      <NewsletterBand />
      <footer className="bg-[#3a2110] text-[#f3e3c3]">
        <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="reveal">
            <div className="flex items-center gap-2.5">
              <span className="w-10 h-10 rounded-full bg-[#b97a1e] text-white grid place-items-center font-serif font-bold">AH</span>
              <span className="font-serif text-lg font-bold text-white leading-tight">AL HILAL<br /><span className="text-[10px] tracking-[.3em] text-[#e8b34b]">ORGANIC FOOD</span></span>
            </div>
            <p className="mt-3 text-sm">{SITE.tagline}</p>
            <p className="mt-2 text-sm text-[#d9c39a]">We never compromise on quality or quantity. Khalis shahad, desi ghee, panjiri aur shilajit — Paradise City, Jhang se poore Pakistan tak.</p>
            <p className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
              <a href={SITE.instagram} target="_blank" className="ah-btn border border-white/25 rounded-full px-3.5 py-1.5 hover:bg-white/10">Instagram</a>
              <a href={SITE.tiktok} target="_blank" className="ah-btn border border-white/25 rounded-full px-3.5 py-1.5 hover:bg-white/10">TikTok</a>
              <a href={waLink("Assalam o Alaikum! Mujhe order karna hai.")} target="_blank" className="ah-btn border border-white/25 rounded-full px-3.5 py-1.5 hover:bg-white/10">WhatsApp</a>
            </p>
          </div>
          <div className="reveal">
            <p className="font-bold text-white mb-3">Quick Links</p>
            <ul className="grid gap-2 text-sm">
              <li><Link href="/" className="ah-foot-link hover:text-white">Home</Link></li>
              <li><Link href="/shop" className="ah-foot-link hover:text-white">Shop All Products</Link></li>
              <li><Link href="/honey-price-in-pakistan" className="ah-foot-link hover:text-white">Honey Price in Pakistan</Link></li>
              <li><Link href="/about" className="ah-foot-link hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="ah-foot-link hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div className="reveal">
            <p className="font-bold text-white mb-3">Customer Care</p>
            <ul className="grid gap-2 text-sm">
              <li><Link href="/track-order" className="ah-foot-link hover:text-white">Track Your Order</Link></li>
              <li><Link href="/cart" className="ah-foot-link hover:text-white">Your Cart</Link></li>
              <li><Link href="/policies#refund" className="ah-foot-link hover:text-white">Refund Policy</Link></li>
              <li><Link href="/policies#shipping" className="ah-foot-link hover:text-white">Shipping Policy</Link></li>
              <li><Link href="/policies#privacy" className="ah-foot-link hover:text-white">Privacy Policy</Link></li>
              <li><Link href="/policies#terms" className="ah-foot-link hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>
          <div className="reveal">
            <p className="font-bold text-white mb-3">Contact</p>
            <p className="text-sm flex gap-2"><MapPin size={16} className="shrink-0 mt-0.5 text-[#e8b34b]" /> {SITE.address}</p>
            <p className="text-sm mt-3 flex gap-2"><Phone size={16} className="shrink-0 mt-0.5 text-[#e8b34b]" /> <a href={`tel:${SITE.phone}`} className="ah-foot-link hover:text-white font-semibold">{SITE.phone}</a></p>
            <p className="text-sm mt-3 flex gap-2"><MessageCircle size={16} className="shrink-0 mt-0.5 text-[#e8b34b]" /> WhatsApp par order karein, jawab jald milega.</p>
            <p className="text-sm mt-3 text-[#d9c39a]">Wholesale + Retail dono available. Free delivery · Cash on Delivery.</p>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-[#d9c39a]">
          © {new Date().getFullYear()} AL HILAL ORGANIC FOOD · Paradise City, Jhang, Punjab, Pakistan · {SITE.phone}
        </div>
      </footer>
    </>
  );
}

export function TrustBar() {
  const items = [
    [Truck, "Free Home Delivery", "Poore Pakistan mein, bina charges"],
    [Banknote, "Cash on Delivery", "Pehle parcel check, phir pay"],
    [ShieldCheck, "Money-Back Guarantee", "Purity par shak ho to paisay wapas"],
    [PackageCheck, "Wholesale + Retail", "Dukan aur ghar, dono ke liye"],
  ] as const;
  return (
    <div data-ambient className="ah-live reveal grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#ecdcc0] rounded-2xl overflow-hidden">
      {items.map(([Icon, t, s], i) => (
        <div key={t} className={`ah-trust-cell p-4 sm:p-5 flex gap-3 items-center ${i % 2 === 1 ? "border-l border-[#f5ead2]" : ""} ${i >= 2 ? "max-lg:border-t max-lg:border-[#f5ead2]" : ""} ${i > 0 ? "lg:border-l lg:border-[#f5ead2]" : ""}`}>
          <span className="ah-trust-icon w-11 h-11 rounded-full bg-[#fbf0d8] grid place-items-center shrink-0"><Icon className="text-[#b97a1e]" size={22} /></span>
          <span><b className="block text-sm text-[#4a2c14]">{t}</b><span className="text-xs text-[#7a5c38]">{s}</span></span>
        </div>
      ))}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, urdu, sub }: { eyebrow?: string; title: string; urdu?: string; sub?: string }) {
  return (
    <div className="ah-heading text-center max-w-2xl mx-auto reveal">
      {eyebrow && <p className="ah-eyebrow tracking-[.3em] text-[#b97a1e] font-bold text-xs uppercase">{eyebrow}</p>}
      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#4a2c14] mt-2">{title}</h2>
      {urdu && <p className="text-lg text-[#8a5a1d] mt-1" dir="rtl" lang="ur">{urdu}</p>}
      {sub && <p className="text-[#7a5c38] mt-2">{sub}</p>}
      <div className="flex items-center justify-center gap-2 mt-4" aria-hidden>
        <span className="ah-ornament-line h-px w-10 bg-[#d9c39a] origin-right" /><span className="ah-ornament-star text-[#b97a1e] text-sm">✦</span><span className="ah-ornament-line h-px w-10 bg-[#d9c39a] origin-left" />
      </div>
    </div>
  );
}

export function FaqList({ faqs }: { faqs: [string, string][] }) {
  return (
    <div className="grid gap-3">
      {faqs.map(([q, a]) => (
        <details key={q} className="ah-faq reveal bg-white border border-[#ecdcc0] rounded-2xl overflow-hidden">
          <summary className="flex items-center justify-between gap-3 px-5 py-4 font-semibold text-[#4a2c14] cursor-pointer hover:bg-[#fff6e6]">
            {q}
            <ChevronDown className="ah-chev shrink-0 text-[#b97a1e]" size={20} />
          </summary>
          <div className="ah-faq-body"><div><p className="px-5 pb-5 text-sm sm:text-[15px] leading-relaxed text-[#6b4a26]">{a}</p></div></div>
        </details>
      ))}
    </div>
  );
}

export function ProductCard({ p }: { p: any }) {
  const { add } = useCart();
  const [vi, setVi] = useState(0);
  const [added, setAdded] = useState(false);
  const v = p.variants[vi] || p.variants[0];
  return (
    <article data-tilt-card className="reveal ah-card ah-tilt bg-white rounded-2xl border border-[#ecdcc0] overflow-hidden shadow-sm flex flex-col">
      <Link href={`/product/${p.slug}`} className="relative block aspect-square bg-[#fbf0d8] overflow-hidden">
        <Image src={p.image} alt={p.name} fill sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" className="ah-card-img object-cover" />
        <span className="ah-card-badge absolute top-3 left-3 bg-[#4a2c14] text-[#ffe9bd] text-[11px] font-bold px-2.5 py-1 rounded-full">Free Delivery</span>
        <span className="ah-card-badge absolute top-3 right-3 bg-[#b97a1e] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">{p.category}</span>
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-[15px] text-[#8a5a1d] leading-snug text-right" dir="rtl" lang="ur">{p.urduName}</p>
        <Link href={`/product/${p.slug}`}>
          <h3 className="font-serif font-bold text-[#4a2c14] text-lg leading-snug mt-0.5 hover:text-[#b97a1e]">{p.name}</h3>
        </Link>
        <p className="text-[13px] text-[#7a5c38] mt-1 line-clamp-2">{p.shortDesc}</p>
        <div className="flex flex-wrap gap-1.5 mt-3" role="group" aria-label="Size">
          {p.variants.map((x: any, i: number) => (
            <button key={x.label} onClick={() => setVi(i)} aria-pressed={i === vi}
              className={`ah-pill px-3 py-1.5 rounded-full border text-[13px] font-semibold ${i === vi ? "bg-[#4a2c14] text-white border-[#4a2c14]" : "border-[#d9c39a] text-[#5b3a1a] hover:border-[#b97a1e]"}`}>
              {x.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-xl font-extrabold text-[#8a4b08]">
          <span key={v.price} className="ah-price-pop">{rs(v.price)}</span> <span className="text-xs font-medium text-[#7a5c38]">/ {v.label} · COD</span>
        </p>
        <button
          onClick={() => {
            add({ slug: p.slug, name: p.name, image: p.image, variantLabel: v.label, price: v.price, qty: 1 });
            setAdded(true);
            setTimeout(() => setAdded(false), 1800);
          }}
          className={`ah-btn mt-3 w-full font-bold rounded-full py-3 flex items-center justify-center gap-2 ${added ? "ah-added " : ""}${added ? "bg-[#1faa55] text-white" : "bg-[#b97a1e] hover:bg-[#9c6413] text-white"}`}
        >
          <ShoppingCart size={18} /> {added ? "Cart mein add ho gaya ✓" : "Add to Cart"}
        </button>
      </div>
    </article>
  );
}

export function Reveal() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.add("anim-fallback");
      document.querySelectorAll(".reveal").forEach((el) => el.classList.add("ah-in"));
      return;
    }
    let ctx: any;
    let cancelled = false;
    // Ambient gating: pause loops offscreen (battery/perf), run when visible.
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.target.classList.toggle("ah-live", e.isIntersecting));
    }, { threshold: 0.04 });
    document.querySelectorAll("[data-ambient], .ah-card, .ah-hex").forEach((el) => io.observe(el));
    // 3D tilt + cursor shine (desktop fine-pointer only; touch keeps ambient motion)
    const tiltCleanups: (() => void)[] = [];
    if (window.matchMedia("(pointer: fine)").matches) {
      document.querySelectorAll<HTMLElement>("[data-tilt], [data-tilt-card]").forEach((el) => {
        const card = el.hasAttribute("data-tilt-card");
        const max = card ? 6 : 4.5;
        let raf = 0;
        const move = (ev: MouseEvent) => {
          const r = el.getBoundingClientRect();
          const px = (ev.clientX - r.left) / r.width, py = (ev.clientY - r.top) / r.height;
          el.style.setProperty("--mx", `${px * 100}%`); el.style.setProperty("--my", `${py * 100}%`);
          cancelAnimationFrame(raf);
          raf = requestAnimationFrame(() => {
            el.style.transform = `perspective(900px) rotateX(${((0.5 - py) * max).toFixed(2)}deg) rotateY(${((px - 0.5) * max).toFixed(2)}deg)${card ? " translateY(-6px)" : ""}`;
          });
        };
        const leave = () => { cancelAnimationFrame(raf); el.style.transition = "transform .6s cubic-bezier(.22,1,.36,1)"; el.style.transform = ""; setTimeout(() => { el.style.transition = ""; }, 620); };
        const enter = () => { el.style.transition = "transform .18s ease-out"; };
        el.addEventListener("mouseenter", enter); el.addEventListener("mousemove", move); el.addEventListener("mouseleave", leave);
        tiltCleanups.push(() => { el.removeEventListener("mouseenter", enter); el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); });
      });
    }
    // Above-the-fold reveals animate immediately via CSS (no GSAP wait, no blank gap).
    document.querySelectorAll<HTMLElement>(".reveal").forEach((el, i) => {
      if (el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.style.transitionDelay = `${Math.min(i, 6) * 70}ms`;
        requestAnimationFrame(() => el.classList.add("ah-in", "ah-css-in"));
      }
    });
    let started = false;
    const start = async () => { if (started || cancelled) return; started = true;
      try {
        const gsap = (await import("gsap")).default;
        const { ScrollTrigger } = await import("gsap/ScrollTrigger");
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        (window as any).__ahGsap = true;
        ctx = gsap.context(() => {
          // Staggered batch reveals: siblings entering together cascade.
          ScrollTrigger.batch(".reveal", {
            start: "top 92%",
            once: true,
            onEnter: (els: Element[]) => {
              els = els.filter((el) => !el.classList.contains("ah-css-in"));
              if (!els.length) return;
              gsap.fromTo(els,
                { y: 58, opacity: 0, scale: 0.94, rotation: (i:number)=> (i%2? 1.4 : -1.4) },
                { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1.05, ease: "expo.out", stagger: 0.13, overwrite: true,
                  onStart: () => els.forEach((el) => el.classList.add("ah-in")),
                  clearProps: "transform" });
            },
          });
          // Elements already in view on load (batch may miss top ones): reveal now.
          document.querySelectorAll<HTMLElement>(".reveal").forEach((el) => {
            const r = el.getBoundingClientRect();
            if (r.top < window.innerHeight * 0.92 && !el.classList.contains("ah-in")) {
              el.classList.add("ah-in");
              gsap.fromTo(el, { y: 48, opacity: 0, scale: 0.96 }, { y: 0, opacity: 1, scale: 1, duration: 0.95, ease: "expo.out", delay: 0.05, clearProps: "transform" });
            }
          });
          // Image reveal masks (clip-path wipe up)
          gsap.utils.toArray<HTMLElement>(".ah-mask").forEach((el) => {
            gsap.to(el, { clipPath: "inset(0 0 0% 0)", duration: 1.05, ease: "expo.out",
              scrollTrigger: { trigger: el, start: "top 88%", once: true } });
          });
          // Subtle parallax on banner / video / hero imagery (transform only, scrubbed)
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
            const amt = parseFloat(el.dataset.parallax || "6");
            gsap.fromTo(el, { yPercent: -amt / 2 }, { yPercent: amt / 2, ease: "none",
              scrollTrigger: { trigger: el.parentElement || el, start: "top bottom", end: "bottom top", scrub: 0.6 } });
          });
          // Scrubbed scale (ghee banner / purity video) + horizontal-feel category drift
          gsap.utils.toArray<HTMLElement>("[data-scrub-scale]").forEach((el) => {
            gsap.fromTo(el, { scale: 0.9, y: 36 }, { scale: 1, y: 0, ease: "none",
              scrollTrigger: { trigger: el, start: "top 96%", end: "top 42%", scrub: 0.7 } });
          });
          gsap.utils.toArray<HTMLElement>("[data-drift-x]").forEach((el) => {
            gsap.fromTo(el, { x: 26 }, { x: -26, ease: "none",
              scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
          });
          // Honest-number count-ups (hero starting price etc.)
          gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
            const target = parseFloat(el.dataset.count || "0");
            const prefix = el.dataset.prefix || "";
            const obj = { v: target * 0.55 };
            gsap.to(obj, { v: target, duration: 1.1, ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 95%", once: true },
              onUpdate: () => { el.textContent = prefix + Math.round(obj.v).toLocaleString("en-PK"); },
              onComplete: () => { el.textContent = prefix + target.toLocaleString("en-PK"); } });
          });
        });
      } catch {
        document.documentElement.classList.add("anim-fallback");
        document.querySelectorAll(".reveal").forEach((el) => el.classList.add("ah-in"));
      }
    };
    const timer = setTimeout(start, 1000);
    window.addEventListener("scroll", start, { passive: true, once: true });
    return () => { cancelled = true; io.disconnect(); tiltCleanups.forEach((f) => f()); clearTimeout(timer); window.removeEventListener("scroll", start); ctx?.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  return null;
}

export function WhatsAppFloat() {
  return (
    <a href={waLink("Assalam o Alaikum! Mujhe AL HILAL ORGANIC FOOD se order karna hai.")} target="_blank" aria-label="WhatsApp order"
      className="ah-wa-float fixed bottom-5 right-5 z-40 bg-[#25d366] text-white w-14 h-14 rounded-full grid place-items-center shadow-xl">
      <MessageCircle size={28} />
    </a>
  );
}
