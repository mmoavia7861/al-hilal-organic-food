"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import {
  ShoppingCart, Search, Menu, X, Phone, MessageCircle, ShieldCheck, Truck,
  Banknote, PackageCheck, ChevronDown, MapPin, Send, Heart, Sun, Moon,
} from "lucide-react";
import { useCart } from "./cart";
import { SITE, waLink } from "@/lib/site";

export const rs = (n: number) => "Rs " + n.toLocaleString("en-PK");

const NAV = [
  ["Home", "/"],
  ["Shop", "/shop"],
  ["Honey Price", "/honey-price-in-pakistan"],
  ["Blog", "/blog"],
  ["About Us", "/about"],
  ["Contact", "/contact"],
  ["Track Order", "/track-order"],
] as const;

export function Header() {
  const { count, wishlist } = useCart();
  const [dark, setDark] = useState(false);
  useEffect(() => { setDark(document.documentElement.classList.contains("dark")); }, []);
  const toggleTheme = () => { const next = !document.documentElement.classList.contains("dark"); document.documentElement.classList.toggle("dark", next); try { localStorage.setItem("pf_theme", next ? "dark" : "light"); } catch {} setDark(next); };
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
    <header className={`ah-header sticky top-0 z-40 shadow-[0_1px_0_#ddd6b8] ${scrolled ? "ah-scrolled" : ""}`}>
      <div className="bg-[#10281c] text-[#ffe9bd] overflow-hidden py-2 text-xs sm:text-[13px] font-medium">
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
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3">
          <button className="lg:hidden p-2 -ml-1.5 sm:-ml-2 text-[#14532d] shrink-0" aria-label="Menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 mr-auto min-w-0">
            <span className="ah-logo-mark relative w-9 h-9 sm:w-11 sm:h-11 rounded-full overflow-hidden ring-2 ring-[#c9bd8f] shrink-0"><Image src="/images/logo.jpg" alt="PashaFood logo" fill sizes="44px" className="object-contain" /></span>
            <span className="leading-tight">
              <span className="block font-serif font-bold text-[#14532d] tracking-wide text-[16px] min-[400px]:text-[17px] sm:text-lg whitespace-nowrap">PashaFood<span className="text-[#a87b12]">.pk</span></span>
              <span className="hidden min-[480px]:block text-[10px] tracking-[.32em] text-[#8a6d1d] font-semibold whitespace-nowrap">PURE · NATURAL · PREMIUM</span>
            </span>
          </Link>
          <nav className="hidden lg:flex gap-5 xl:gap-7 text-[15px] font-medium text-[#1b4332]">
            {NAV.map(([t, h]) => (
              <Link key={h} href={h} className="ah-navlink hover:text-[#a87b12] py-1 transition-colors">{t}</Link>
            ))}
          </nav>
          <a href={`tel:${SITE.phone}`} className="hidden xl:flex items-center gap-2 text-sm font-bold text-[#14532d] ml-4">
            <Phone size={17} className="text-[#a87b12]" /> {SITE.phone}
          </a>
          <button onClick={toggleTheme} aria-label={dark ? "Light mode" : "Dark mode"} aria-pressed={dark} title={dark ? "Light mode" : "Dark mode"} className="ah-iconbtn p-1.5 sm:p-2 text-[#1b4332] hover:text-[#a87b12] shrink-0">{dark ? <Sun size={21} /> : <Moon size={21} />}</button>
          <Link href="/wishlist" aria-label="Wishlist" className="ah-iconbtn relative p-1.5 sm:p-2 text-[#1b4332] hover:text-[#a87b12] shrink-0">
            <Heart size={21} />
            {wishlist.length > 0 && (<span className="ah-badge absolute -top-0.5 -right-0.5 bg-[#b91c1c] text-white text-[11px] w-5 h-5 rounded-full grid place-items-center font-bold">{wishlist.length}</span>)}
          </Link>
          <Link href="/search" aria-label="Search" className="ah-iconbtn p-1.5 sm:p-2 text-[#1b4332] hover:text-[#a87b12] shrink-0"><Search size={21} /></Link>
          <Link href="/cart" aria-label="Cart" className="ah-iconbtn relative p-1.5 sm:p-2 text-[#1b4332] hover:text-[#a87b12] shrink-0">
            <ShoppingCart size={22} />
            {count > 0 && (
              <span key={count} className="ah-badge absolute -top-0.5 -right-0.5 bg-[#a87b12] text-white text-[11px] w-5 h-5 rounded-full grid place-items-center font-bold">{count}</span>
            )}
          </Link>
        </div>
        {open && (
          <nav className="ah-mobile-menu lg:hidden border-t border-[#ddd6b8] px-4 py-2 grid bg-[#fffdf8]">
            {[...NAV, ["Wishlist", "/wishlist"] as const].map(([t, h]) => (
              <Link key={h} href={h} onClick={() => setOpen(false)} className="py-2.5 font-medium text-[#1b4332] border-b border-[#efe9d2] last:border-0">{t}</Link>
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
    <section className="reveal bg-[#ece5c8] border-y border-[#ddd6b8] mt-20">
      <div className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14532d]">Price aur offers ki khabar sab se pehle</h2>
          <p className="text-[#52796f] mt-1 text-sm sm:text-base">Apna WhatsApp number bhejein — nayi price list aur wholesale rates seedha aap tak. Spam bilkul nahi.</p>
        </div>
        <form
          className="flex gap-2 max-w-full"
          onSubmit={(e) => {
            e.preventDefault();
            window.open(waLink(`Assalam o Alaikum! Mujhe PashaFood ki price list aur offers chahiye. Mera number: ${phone || "(yehi number)"}`), "_blank");
          }}
        >
          <input value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" placeholder="WhatsApp number likhein" aria-label="WhatsApp number"
            className="flex-1 min-w-0 bg-white border border-[#c9bd8f] rounded-full px-4 sm:px-5 py-3.5 text-[15px] text-[#14532d]" />
          <button className="ah-btn bg-[#14532d] hover:bg-[#1b4332] text-white font-bold px-4 sm:px-6 py-3.5 rounded-full flex items-center gap-2 shrink-0">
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
      <footer className="bg-[#10281c] text-[#f3e3c3]">
        <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="reveal">
            <div className="flex items-center gap-2.5">
              <span className="relative w-10 h-10 rounded-full overflow-hidden shrink-0"><Image src="/images/logo.jpg" alt="PashaFood logo" fill sizes="40px" className="object-contain" /></span>
              <span className="font-serif text-lg font-bold text-white leading-tight">PashaFood.pk<br /><span className="text-[10px] tracking-[.3em] text-[#e8b34b]">PURE · NATURAL · PREMIUM</span></span>
            </div>
            <p className="mt-3 text-sm">{SITE.tagline}</p>
            <p className="mt-2 text-sm text-[#c9bd8f]">Pure, natural aur premium. Khalis shahad, desi ghee, shahi panjiri, alsi balls, makhan aur shilajit — Lahore se poore Pakistan tak.</p>
            <p className="mt-4 flex flex-wrap gap-2 text-sm font-semibold">
              <a href={SITE.instagram} target="_blank" className="ah-btn border border-white/25 rounded-full px-3.5 py-1.5 hover:bg-white/10">Instagram</a>
              <a href={SITE.facebook} target="_blank" className="ah-btn border border-white/25 rounded-full px-3.5 py-1.5 hover:bg-white/10">Facebook</a>
              <a href={waLink("Assalam o Alaikum! Mujhe order karna hai.")} target="_blank" className="ah-btn border border-white/25 rounded-full px-3.5 py-1.5 hover:bg-white/10">WhatsApp</a>
            </p>
          </div>
          <div className="reveal">
            <p className="font-bold text-white mb-3">Quick Links</p>
            <ul className="grid gap-2 text-sm">
              <li><Link href="/" className="ah-foot-link hover:text-white">Home</Link></li>
              <li><Link href="/shop" className="ah-foot-link hover:text-white">Shop All Products</Link></li>
              <li><Link href="/honey-price-in-pakistan" className="ah-foot-link hover:text-white">Honey Price in Pakistan</Link></li>
              <li><Link href="/blog" className="ah-foot-link hover:text-white">Blog</Link></li>
              <li><Link href="/about" className="ah-foot-link hover:text-white">About Us</Link></li>
              <li><Link href="/contact" className="ah-foot-link hover:text-white">Contact</Link></li>
            </ul>
          </div>
          <div className="reveal">
            <p className="font-bold text-white mb-3">Customer Care</p>
            <ul className="grid gap-2 text-sm">
              <li><Link href="/track-order" className="ah-foot-link hover:text-white">Track Your Order</Link></li>
              <li><Link href="/cart" className="ah-foot-link hover:text-white">Your Cart</Link></li>
              <li><Link href="/wishlist" className="ah-foot-link hover:text-white">Wishlist</Link></li>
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
            <p className="text-sm mt-3 text-[#c9bd8f]">Wholesale + Retail dono available. Free delivery · Cash on Delivery.</p>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 px-4 text-center text-xs text-[#c9bd8f]">
          © {new Date().getFullYear()} PashaFood.pk · Lahore · {SITE.phone}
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
    <div data-ambient className="ah-live reveal grid grid-cols-2 lg:grid-cols-4 bg-white border border-[#ddd6b8] rounded-2xl overflow-hidden">
      {items.map(([Icon, t, s], i) => (
        <div key={t} className={`ah-trust-cell p-3.5 sm:p-5 flex max-sm:flex-col max-sm:items-start gap-2.5 sm:gap-3 sm:items-center ${i % 2 === 1 ? "border-l border-[#efe9d2]" : ""} ${i >= 2 ? "max-lg:border-t max-lg:border-[#efe9d2]" : ""} ${i > 0 ? "lg:border-l lg:border-[#efe9d2]" : ""}`}>
          <span className="ah-trust-icon w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#f3ecd7] grid place-items-center shrink-0"><Icon className="text-[#a87b12]" size={22} /></span>
          <span><b className="block text-sm text-[#14532d]">{t}</b><span className="text-xs text-[#52796f]">{s}</span></span>
        </div>
      ))}
    </div>
  );
}

export function SectionHeading({ eyebrow, title, urdu, sub }: { eyebrow?: string; title: string; urdu?: string; sub?: string }) {
  return (
    <div className="ah-heading text-center max-w-2xl mx-auto reveal">
      {eyebrow && <p className="ah-eyebrow tracking-[.3em] text-[#a87b12] font-bold text-xs uppercase">{eyebrow}</p>}
      <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532d] mt-2">{title}</h2>
      {urdu && <p className="text-lg text-[#8a6d1d] mt-1" dir="rtl" lang="ur">{urdu}</p>}
      {sub && <p className="text-[#52796f] mt-2">{sub}</p>}
      <div className="flex items-center justify-center gap-2 mt-4" aria-hidden>
        <span className="ah-ornament-line h-px w-10 bg-[#c9bd8f] origin-right" /><span className="ah-ornament-star text-[#a87b12] text-sm">✦</span><span className="ah-ornament-line h-px w-10 bg-[#c9bd8f] origin-left" />
      </div>
    </div>
  );
}

export function FaqList({ faqs }: { faqs: [string, string][] }) {
  return (
    <div className="grid gap-3">
      {faqs.map(([q, a]) => (
        <details key={q} className="ah-faq reveal bg-white border border-[#ddd6b8] rounded-2xl overflow-hidden">
          <summary className="flex items-center justify-between gap-3 px-5 py-4 font-semibold text-[#14532d] cursor-pointer hover:bg-[#f7f3e2]">
            {q}
            <ChevronDown className="ah-chev shrink-0 text-[#a87b12]" size={20} />
          </summary>
          <div className="ah-faq-body"><div><p className="px-5 pb-5 text-sm sm:text-[15px] leading-relaxed text-[#2d5a3d]">{a}</p></div></div>
        </details>
      ))}
    </div>
  );
}

export function ProductCard({ p }: { p: any }) {
  const { add, inWishlist, toggleWishlist } = useCart();
  const wished = inWishlist(p.slug);
  const [vi, setVi] = useState(0);
  const [added, setAdded] = useState(false);
  const v = p.variants[vi] || p.variants[0];
  return (
    <article data-tilt-card className="reveal ah-card ah-tilt relative bg-white rounded-2xl border border-[#ddd6b8] overflow-hidden shadow-sm flex flex-col">
      <Link href={`/product/${p.slug}`} className="pf-imgbox relative block aspect-[4/5] overflow-hidden">
        <Image src={p.image} alt={p.name} fill sizes="(max-width:640px) 50vw, (max-width:1024px) 33vw, 25vw" className="ah-card-img object-contain" />
        <span className="ah-card-badge absolute top-2 left-2 sm:top-3 sm:left-3 bg-[#14532d] text-[#ffe9bd] text-[11px] font-bold px-2.5 py-1 rounded-full">Free Delivery</span>
        <span className="ah-card-badge max-sm:hidden absolute top-2 right-2 sm:top-3 sm:right-3 bg-[#a87b12] text-white text-[11px] font-bold px-2.5 py-1 rounded-full">{p.category}</span>
      </Link>
      <button onClick={() => toggleWishlist(p)} aria-label={wished ? `${p.name} wishlist se hatayein` : `${p.name} wishlist mein dalain`} aria-pressed={wished}
        className={`ah-iconbtn absolute top-11 right-3 z-10 w-9 h-9 rounded-full grid place-items-center shadow ${wished ? "bg-[#b91c1c] text-white" : "bg-white/95 text-[#b91c1c]"}`}>
        <Heart size={18} fill={wished ? "currentColor" : "none"} />
      </button>
      <div className="p-3 sm:p-4 flex flex-col flex-1">
        <p className="text-[15px] text-[#8a6d1d] leading-snug text-right" dir="rtl" lang="ur">{p.urduName}</p>
        <Link href={`/product/${p.slug}`}>
          <h3 className="font-serif font-bold text-[#14532d] text-[16px] sm:text-lg leading-snug mt-0.5 hover:text-[#a87b12]">{p.name}</h3>
        </Link>
        <p className="text-[13px] text-[#52796f] mt-1 line-clamp-2">{p.shortDesc}</p>
        <div className="flex flex-wrap gap-1.5 mt-3" role="group" aria-label="Size">
          {p.variants.map((x: any, i: number) => (
            <button key={x.label} onClick={() => setVi(i)} aria-pressed={i === vi}
              className={`ah-pill px-3 py-1.5 rounded-full border text-[13px] font-semibold ${i === vi ? "bg-[#14532d] text-white border-[#14532d]" : "border-[#c9bd8f] text-[#1b4332] hover:border-[#a87b12]"}`}>
              {x.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-lg sm:text-xl font-extrabold text-[#14532d]">
          <span key={v.price} className="ah-price-pop">{rs(v.price)}</span> <span className="text-xs font-medium text-[#52796f]">/ {v.label} · COD</span>
        </p>
        {typeof p.stock === "number" && p.stock <= 10 && (<p className="text-xs font-bold mt-1 text-[#b45309]">{p.stock > 0 ? `Sirf ${p.stock} baaki hain` : "Stock khatam — WhatsApp par poochein"}</p>)}
        <button
          onClick={() => {
            add({ slug: p.slug, name: p.name, image: p.image, variantLabel: v.label, price: v.price, qty: 1 });
            setAdded(true);
            setTimeout(() => setAdded(false), 1800);
          }}
          className={`ah-btn mt-3 w-full font-bold rounded-full py-3 flex items-center justify-center gap-2 ${added ? "ah-added " : ""}${added ? "bg-[#1faa55] text-white" : "bg-[#a87b12] hover:bg-[#8a6508] text-white"}`}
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
    // FAIL-SAFE reveal sweep (independent of GSAP): animation is decoration,
    // content must never stay blank. ScrollTrigger's onEnter can be missed on
    // fast scroll / anchor jump / late GSAP load, leaving sections invisible.
    // Any .reveal that reaches the viewport but GSAP has not claimed within
    // 450ms is shown via the CSS transition; anything already scrolled past
    // is shown instantly so scrolling back up never finds a blank section.
    const revealEls = Array.from(document.querySelectorAll<HTMLElement>(".reveal, .ah-mask"));
    const pending = new Map<HTMLElement, ReturnType<typeof setTimeout>>();
    const showEl = (el: HTMLElement) => { pending.delete(el); el.classList.add("ah-in", "ah-css-in"); };
    let sweepRaf = 0;
    const sweep = () => {
      sweepRaf = 0;
      const limit = window.innerHeight * 0.94;
      let allShown = true;
      revealEls.forEach((el) => {
        if (el.classList.contains("ah-in")) return;
        allShown = false;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0) { showEl(el); return; } // already scrolled past: must be visible
        if (r.top < limit && !pending.has(el)) {
          pending.set(el, setTimeout(() => { if (!el.classList.contains("ah-in")) showEl(el); }, 450));
        }
      });
      if (allShown) clearInterval(safetyTimer);
    };
    const queueSweep = () => { if (!sweepRaf) sweepRaf = requestAnimationFrame(sweep); };
    const safetyTimer = setInterval(queueSweep, 800);
    window.addEventListener("scroll", queueSweep, { passive: true });
    window.addEventListener("resize", queueSweep);
    window.addEventListener("hashchange", queueSweep);
    queueSweep();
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
          // onEnterBack too: jumping straight to the footer then scrolling up
          // must reveal sections, not leave them blank.
          const batchIn = (els: Element[]) => {
            els = els.filter((el) => !el.classList.contains("ah-css-in"));
            if (!els.length) return;
            gsap.fromTo(els,
              { y: 58, opacity: 0, scale: 0.94, rotation: (i:number)=> (i%2? 1.4 : -1.4) },
              { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1.05, ease: "expo.out", stagger: 0.13, overwrite: true,
                onStart: () => els.forEach((el) => el.classList.add("ah-in")),
                clearProps: "transform" });
          };
          ScrollTrigger.batch(".reveal", {
            start: "top 92%",
            once: true,
            onEnter: batchIn,
            onEnterBack: batchIn,
          });
          // Late images/fonts shift section positions: recalculate triggers.
          window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
          setTimeout(() => ScrollTrigger.refresh(), 800);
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
    return () => { cancelled = true; io.disconnect(); tiltCleanups.forEach((f) => f()); clearTimeout(timer); clearInterval(safetyTimer); pending.forEach((t) => clearTimeout(t)); cancelAnimationFrame(sweepRaf); window.removeEventListener("scroll", start); window.removeEventListener("scroll", queueSweep); window.removeEventListener("resize", queueSweep); window.removeEventListener("hashchange", queueSweep); ctx?.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
  return null;
}

export function WhatsAppFloat({ waNumber }: { waNumber?: string }) {
  const [open, setOpen] = useState(false);
  const num = (waNumber || SITE.wa).replace(/[^0-9]/g, "") || SITE.wa;
  const link = (msg: string) => `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
  const options: [string, string][] = [
    ["Order karna hai", "Assalam o Alaikum! Mujhe PashaFood.pk se order karna hai."],
    ["Price poochna hai", "Assalam o Alaikum! Mujhe PashaFood.pk ki products ki price maloom karni hai."],
    ["Delivery ki maloomat", "Assalam o Alaikum! Mujhe delivery ki maloomat chahiye — kitne din mein aur charges kya hain?"],
    ["Wholesale rates", "Assalam o Alaikum! Mujhe PashaFood.pk ke wholesale rates chahiye."],
    ["Review dena hai", "Assalam o Alaikum! Main PashaFood.pk ko apna review dena chahta hun."],
  ];
  return (
    <div className="ah-wa-wrap fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div role="dialog" aria-label="WhatsApp support" className="ah-wa-panel w-[min(320px,calc(100vw-2.5rem))] bg-white border border-[#ddd6b8] rounded-3xl shadow-2xl overflow-hidden">
          <div className="bg-[#14532d] text-white px-5 py-4 flex items-start gap-3">
            <span className="w-10 h-10 rounded-full bg-[#25d366] grid place-items-center shrink-0"><MessageCircle size={22} /></span>
            <div className="min-w-0">
              <p className="font-bold leading-tight">PashaFood.pk</p>
              <p className="text-[13px] text-[#c9e7d4] leading-snug mt-0.5">WhatsApp par message karein, jald jawab milega</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Band karein" className="ml-auto p-1 -mr-1 hover:text-[#ffe9bd]"><X size={20} /></button>
          </div>
          <div className="p-3 grid gap-1.5">
            {options.map(([label, msg]) => (
              <a key={label} href={link(msg)} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}
                className="flex items-center gap-2.5 px-3.5 py-3 rounded-2xl font-semibold text-[15px] text-[#1b4332] bg-[#f7f3e2] hover:bg-[#ece5c8] transition-colors">
                <MessageCircle size={17} className="text-[#1faa55] shrink-0" /> {label}
              </a>
            ))}
          </div>
        </div>
      )}
      <button onClick={() => setOpen(!open)} aria-label={open ? "WhatsApp support band karein" : "WhatsApp support kholein"} aria-expanded={open}
        className="ah-wa-float bg-[#25d366] text-white w-14 h-14 rounded-full grid place-items-center shadow-xl">
        {open ? <X size={28} /> : <MessageCircle size={28} />}
      </button>
    </div>
  );
}
