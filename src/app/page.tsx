import Image from "next/image";
import Link from "next/link";
import { getProducts, getApprovedReviews, getSetting, rs } from "@/lib/db";
import { ProductCard, TrustBar, SectionHeading, FaqList } from "@/components/ui";
import { SITE, waLink, GOOGLE_REVIEWS_FALLBACK } from "@/lib/site";
import ReviewsSection from "@/components/reviews";
import HeroSlider, { DEFAULT_HERO_SLIDES, DEFAULT_HERO_INTERVAL } from "@/components/hero-slider";
import { ShieldCheck, PackageCheck, Store, Check } from "lucide-react";

export const dynamic = "force-dynamic";

const CATEGORIES = [
  { img: "/images/pure-honey.jpg", title: "Honey", urdu: "شہد", sub: "Small Bee + Big Bee + Nuts Honey", href: "/shop?cat=Honey" },
  { img: "/images/desi-ghee.jpg", title: "Desi Ghee", urdu: "دیسی گھی", sub: "Pure Desi Ghee + Fresh Butter", href: "/shop?cat=Desi%20Ghee" },
  { img: "/images/panjeeri.jpg", title: "Shahi Panjiri", urdu: "شاہی پنجیری", sub: "Shahi Panjiri + Alsi Balls", href: "/shop?cat=Panjiri" },
  { img: "/images/shilajit.jpg", title: "Pure Shilajit", urdu: "شلاجیت", sub: "10g · Rs 1,000", href: "/shop?cat=Shilajit" },
];

const FAQS: [string, string][] = [
  ["Kya delivery waqai free hai?", "Ji haan — poore Pakistan mein har order par delivery bilkul free hai, koi minimum order nahi. Jo price website par hai, wahi aap dein ge."],
  ["Payment kaisay hogi?", "Cash on Delivery (COD) — paisay tab dein jab parcel aap ke haath mein aa jaye. Pehle order check karein, phir pay karein."],
  ["Agar purity par shak ho to?", "Hum money-back guarantee dete hain. Purity par shak ho to WhatsApp 0317-4262273 par rabta karein, hum paisay wapas kar dein ge."],
  ["Small Bee Honey ki price kya hai?", "PashaFood Small Bee Honey (Export Quality) 500g Rs 2,000 aur 1 kg Rs 4,000 hai. Big Bee Honey 500g Rs 1,300 / 1 kg Rs 2,600 hai, free delivery ke saath."],
  ["Wholesale order kaisay karein?", "Dukanon ke liye wholesale rates available hain. WhatsApp 0317-4262273 par message karein, hum rates bhej dein ge."],
  ["Order track kaisay karun?", "Order ke baad aap ko order number milta hai. Website ke Track Order page par order number aur apna phone number likh kar status dekh sakte hain."],
];

export default function Home() {
  const products = getProducts();
  const ghee = products.find((p) => p.slug === "desi-ghee");
  let heroSlides = DEFAULT_HERO_SLIDES, heroInterval = DEFAULT_HERO_INTERVAL;
  try { const h = JSON.parse(getSetting("heroSlider", "")); if (h?.slides?.length) heroSlides = h.slides; if (Number(h?.interval) > 0) heroInterval = Number(h.interval); } catch {}
  return (
    <div>
      {/* HERO — split layout like reference */}
      <section data-ambient className="ah-hex ah-live relative overflow-hidden bg-[#f3ecd7]/70 border-b border-[#ddd6b8]">
        <span className="ah-drip" style={{ left: "6%", top: "12%" }} aria-hidden />
        <span className="ah-drip" style={{ left: "47%", top: "4%", animationDelay: "1.8s" }} aria-hidden />
        <span className="ah-drip" style={{ right: "5%", top: "18%", animationDelay: "3.4s" }} aria-hidden />
        {[
          ["4%","62%",9,"0s",0],["12%","30%",6,"1.4s",1],["22%","78%",7,"2.6s",0],["38%","16%",5,".8s",1],
          ["52%","70%",8,"3.4s",0],["63%","26%",6,"1.9s",1],["74%","82%",9,".4s",0],["86%","44%",6,"2.2s",1],
          ["93%","68%",7,"3s",0],["30%","48%",5,"4.1s",1],["58%","88%",6,"1.1s",0],["80%","10%",5,"2.9s",1],
        ].map(([l,t,s,d,drop]: any, i) => (
          <span key={i} aria-hidden className={`ah-spark ${drop ? "ah-spark-drop" : ""}`}
            style={{ left: l, top: t, width: s, height: drop ? s + 3 : s, animationDelay: d }} />
        ))}
        <div className="max-w-7xl mx-auto px-4 pt-10 pb-12 lg:pt-16 lg:pb-16 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p style={{ "--d": ".05s" } as any} className="ah-hero-item inline-flex items-center gap-2 bg-white border border-[#ddd6b8] rounded-full px-4 py-1.5 text-[13px] font-bold text-[#14532d]">
              <span className="ah-pulse-dot w-2 h-2 rounded-full bg-[#a87b12]" /> From Lahore — Wholesale + Retail
            </p>
            <h1 aria-label="Pure Honey and Desi Ghee, Pure – Natural – Premium" className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#14532d] leading-[1.12] mt-5">
              <span aria-hidden>
                {["Pure","Honey","&","Desi","Ghee,"].map((w,i)=>(
                  <span key={w+i} className="ah-word" style={{ "--d": `${0.1+i*0.11}s` } as any}>{w}{" "}</span>))}
                <span className="text-[#a87b12]">{["Pure","–","Natural","–","Premium"].map((w,i)=>(
                  <span key={w+i} className="ah-word" style={{ "--d": `${0.68+i*0.11}s` } as any}>{w}{i<4?" ":""}</span>))}</span>
              </span>
            </h1>
            <p style={{ "--d": ".3s" } as any} className="ah-hero-item text-2xl text-[#8a6d1d] mt-3">Pure Honey &amp; Pure Desi Ghee</p>
            <p style={{ "--d": ".42s" } as any} className="ah-hero-item text-lg text-[#2d5a3d] mt-3 leading-relaxed">
              Pure honey, grainy desi ghee, shahi panjiri, alsi balls, fresh butter and shilajit — straight from us to your home.
              Free delivery and Cash on Delivery across Pakistan.
            </p>
            <div style={{ "--d": "1.05s" } as any} className="ah-hero-item flex flex-wrap gap-3 mt-7">
              <Link href="/shop" className="ah-btn ah-pulse-glow bg-[#a87b12] hover:bg-[#8a6508] text-white font-bold px-8 py-4 rounded-full shadow-md">Shop Now</Link>
              <Link href="/honey-price-in-pakistan" className="ah-btn bg-white border-2 border-[#14532d] text-[#14532d] font-bold px-8 py-4 rounded-full hover:bg-[#f7f3e2]">View Price List</Link>
            </div>
            <div style={{ "--d": "1.2s" } as any} className="ah-hero-item flex flex-wrap gap-x-5 gap-y-2 mt-6 text-sm font-semibold text-[#1b4332]">
              <span className="ah-hero-chip items-center gap-1.5"><ShieldCheck size={17} className="text-[#a87b12]" /> Money-Back Guarantee</span>
              <span className="ah-hero-chip items-center gap-1.5"><PackageCheck size={17} className="text-[#a87b12]" /> Check First, Then Pay</span>
              <span className="ah-hero-chip items-center gap-1.5"><Store size={17} className="text-[#a87b12]" /> Wholesale + Retail</span>
            </div>
          </div>
          <div className="ah-tilt-wrap relative">
          <div data-tilt className="relative">
           <div className="ah-hero-sway relative">
            <div className="ah-rot-badge -top-8 -left-3 sm:-left-8" aria-hidden>
              <svg viewBox="0 0 120 120"><defs><path id="ah-circ" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>
                <circle cx="60" cy="60" r="58" fill="#14532d"/><circle cx="60" cy="60" r="34" fill="none" stroke="#e8b34b" strokeDasharray="3 5"/>
                <text fill="#ffe9bd" fontSize="12.5" fontWeight="700" letterSpacing="2.5"><textPath href="#ah-circ">PURE • NATURAL • PREMIUM • PASHAFOOD.PK •</textPath></text></svg>
              <span className="ah-rot-core">✦</span>
            </div>
            <HeroSlider slides={heroSlides} interval={heroInterval} />
            <div className="ah-bob absolute -bottom-5 left-4 sm:left-8 bg-white rounded-2xl shadow-lg border border-[#ddd6b8] px-5 py-3.5">
              <p className="text-xs font-bold tracking-wide text-[#52796f] uppercase">Small Bee Honey (Export Quality)</p>
              <p className="font-extrabold text-[#14532d] text-lg leading-tight"><span data-count="2000" data-prefix="Rs ">{rs(2000)}</span> <span className="text-xs font-medium text-[#52796f]">from 500g · Free Delivery</span></p>
            </div>
            <div className="ah-bob-2 absolute -top-4 right-4 sm:right-8 bg-[#14532d] text-[#ffe9bd] rounded-2xl shadow-lg px-4 py-2.5 text-sm font-bold">
              Cash on Delivery
            </div>
           </div>
          </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="max-w-7xl mx-auto px-4 mt-12"><TrustBar /></section>

      {/* CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 mt-16">
        <SectionHeading eyebrow="Shop by Category" title="Kya chahiye aap ko?" urdu="ہماری خالص مصنوعات" sub="Har product khalis, har order par free delivery + COD." />
        <div data-drift-x className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          {CATEGORIES.map((c) => (
            <Link key={c.title} href={c.href} data-tilt-card className="reveal ah-card ah-tilt group bg-white rounded-3xl border border-[#ddd6b8] overflow-hidden">
              <div className="pf-imgbox relative aspect-[4/5] overflow-hidden">
                <Image src={c.img} alt={c.title} fill sizes="(max-width:1024px) 50vw, 25vw" className="ah-card-img object-contain" />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-serif font-bold text-lg text-[#14532d]">{c.title}</h3>
                <p className="text-[#8a6d1d]" dir="rtl" lang="ur">{c.urdu}</p>
                <p className="text-[13px] text-[#52796f] mt-0.5">{c.sub} <span className="ah-cat-arrow inline-block font-bold text-[#a87b12]">→</span></p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BEST SELLERS / ALL PRODUCTS */}
      <section className="max-w-7xl mx-auto px-4 mt-20">
        <SectionHeading eyebrow="Best Sellers" title="Hamari Products" urdu="خالص اور قدرتی" sub="Size chunein, cart mein daalein — paisay parcel milne par dein." />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-9">
          {products.map((p) => <ProductCard key={p.slug} p={p} />)}
          <article data-tilt-card className="reveal ah-card ah-tilt bg-[#14532d] text-[#f7ead2] rounded-2xl overflow-hidden flex flex-col justify-center p-6 sm:p-8">
            <p className="tracking-[.25em] text-[#e8b34b] font-bold text-xs uppercase">Wholesale</p>
            <h3 className="font-serif text-2xl font-bold text-white mt-2">Dukan ke liye rates chahiye?</h3>
            <p className="text-sm mt-2 leading-relaxed text-[#e9d9ba]">Shahad, ghee, shahi panjiri, makhan, alsi balls aur shilajit par wholesale rates available hain. WhatsApp par message karein.</p>
            <a href={waLink("Assalam o Alaikum! Mujhe wholesale rates chahiye.")} target="_blank"
              className="ah-btn mt-5 inline-block text-center bg-[#e8b34b] hover:bg-[#d9a53a] text-[#14532d] font-bold px-6 py-3 rounded-full">
              WhatsApp: {SITE.phone}
            </a>
          </article>
        </div>
      </section>

      {/* DESI GHEE BANNER */}
      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div className="grid lg:grid-cols-2 rounded-[2rem] overflow-hidden border border-[#ddd6b8] bg-white shadow-sm">
          <div data-scrub-scale className="ah-mask pf-imgbox relative aspect-[4/5] lg:aspect-auto lg:min-h-[520px] overflow-hidden">
            <Image src="/images/desi-ghee.jpg" alt="Danedar khalis desi ghee" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-contain" />
            <span className="ah-bob absolute top-4 left-4 bg-[#a87b12] text-white text-xs font-bold px-3 py-1.5 rounded-full">Khalis Makhan Wala</span>
          </div>
          <div className="p-7 sm:p-10 flex flex-col justify-center reveal">
            <p className="tracking-[.3em] text-[#a87b12] font-bold text-xs uppercase">Pure Natural Desi Ghee</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532d] mt-2">Danedar Desi Ghee, Ghar Jaisa Zaiqa</h2>
            <p className="text-xl text-[#8a6d1d] mt-1" dir="rtl" lang="ur">خالص دیسی گھی</p>
            <p className="text-[#2d5a3d] mt-3 leading-relaxed">
              Roti, paratha, daal ya mithaas — asli desi ghee ki khushboo hi alag hai. Banaspati se bilkul mukhtalif, khalis makhan se tayyar.
            </p>
            <ul className="mt-4 grid gap-2 text-[15px] text-[#1b4332] font-medium">
              {["500g " + rs(1500) + " · 1 kg " + rs(3000), "Free delivery, Cash on Delivery", "Money-back guarantee"].map((t) => (
                <li key={t} className="flex gap-2"><Check className="text-[#a87b12] shrink-0" size={19} /> {t}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3 mt-6">
              <Link href="/product/desi-ghee" className="ah-btn bg-[#a87b12] hover:bg-[#8a6508] text-white font-bold px-7 py-3.5 rounded-full">Desi Ghee Order Karein</Link>
              {ghee && <span className="self-center font-extrabold text-[#14532d]">{rs(ghee.variants[0].price)} <span className="text-xs font-medium text-[#52796f]">se shuru</span></span>}
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US / PURITY */}
      <section className="bg-[#14532d] mt-20">
        <div className="max-w-7xl mx-auto px-4 py-14 grid lg:grid-cols-2 gap-10 items-center">
          <div className="reveal">
            <p className="tracking-[.3em] text-[#e8b34b] font-bold text-xs uppercase">Why PashaFood.pk</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white mt-2">Pure, Natural, Premium — Koi Milawat Nahi</h2>
            <p className="mt-4 leading-relaxed text-[#e9d9ba]">
              EST 2024 se PashaFood.pk ka aik hi usool hai: jo label par likha hai, jar mein wahi hai. Koi milawat nahi, koi shortcut nahi — bas pure, natural aur premium products.
            </p>
            <ul className="mt-5 grid gap-3 text-[#f7ead2] font-medium">
              {[
                "Pure – Natural – Premium, har jar par",
                "Money-back guarantee — purity par shak ho to paisay wapas",
                "Lahore se seedha aap ke ghar, free delivery",
              ].map((t) => (
                <li key={t} className="flex gap-2.5"><Check className="text-[#e8b34b] shrink-0 mt-0.5" size={20} /> {t}</li>
              ))}
            </ul>
            <Link href="/about" className="ah-btn inline-block mt-7 bg-[#e8b34b] hover:bg-[#d9a53a] text-[#14532d] font-bold px-7 py-3.5 rounded-full">Hamari Kahani</Link>
          </div>
          <div data-scrub-scale className="reveal"><div className="ah-mask pf-logobox relative aspect-square max-w-[520px] mx-auto w-full rounded-3xl overflow-hidden border-4 border-white/15 shadow-2xl"><Image src="/images/logo.jpg" alt="PashaFood logo — EST 2024" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-contain" /></div></div>
        </div>
      </section>

      {/* GUARANTEE / WHOLESALE (reviews slot — no fake reviews) */}
      <section className="max-w-7xl mx-auto px-4 mt-20">
        <SectionHeading eyebrow="Bharosa" title="Pehle Check Karein, Phir Pay Karein" urdu="پسند نہ آئے تو پیسے واپس" sub="Parcel check karein, pasand na aaye to paisay wapas — aur neeche asal gahakon ke reviews bhi parhein." />
        <div className="grid md:grid-cols-3 gap-4 mt-9">
          {[
            [PackageCheck, "Check Before You Pay", "Parcel haath mein lein, jar dekhein, phir paisay dein. Cash on Delivery har order par."],
            [ShieldCheck, "Money-Back Guarantee", "Purity par zara bhi shak ho to WhatsApp karein — paisay wapas, koi behes nahi."],
            [Store, "Wholesale + Retail", "Ghar ke liye aik jar ho ya dukan ke liye poora stock — dono ke rates available hain."],
          ].map(([Icon, t, s]: any) => (
            <article key={t} data-tilt-card className="reveal ah-card ah-tilt bg-white rounded-3xl border border-[#ddd6b8] p-7 text-center">
              <span className="ah-trust-icon mx-auto w-14 h-14 rounded-full bg-[#f3ecd7] grid place-items-center"><Icon className="text-[#a87b12]" size={27} /></span>
              <h3 className="font-serif font-bold text-xl text-[#14532d] mt-4">{t}</h3>
              <p className="text-sm text-[#52796f] mt-2 leading-relaxed">{s}</p>
            </article>
          ))}
        </div>
        <div className="grid md:grid-cols-3 gap-4 mt-4">
          {[
            ["/images/premium-honey-nuts.jpg", "Nuts Honey", "Badam aur mixed nuts, chhoti makhi ke shahad mein."],
            ["/images/white-makhan-butter.jpg", "Fresh Butter", "Traditional Bilona method, soft aur creamy."],
            ["/images/panjeeri.jpg", "Har Size Available", "500g try karein ya 1 kg family pack lein."],
          ].map(([img, t, s]) => (
            <article key={t} data-tilt-card className="reveal ah-card ah-tilt bg-white rounded-3xl border border-[#ddd6b8] overflow-hidden">
              <div className="ah-mask pf-imgbox relative aspect-[4/5] overflow-hidden"><Image src={img} alt={t} fill sizes="(max-width:768px) 100vw,33vw" className="ah-card-img object-contain" /></div>
              <div className="p-5"><h3 className="font-serif font-bold text-lg text-[#14532d]">{t}</h3><p className="text-sm text-[#52796f] mt-1">{s}</p></div>
            </article>
          ))}
        </div>
      </section>

      {/* REVIEWS + GOOGLE REVIEWS */}
      <ReviewsSection reviews={getApprovedReviews()} products={products.map((x) => ({ slug: x.slug, name: x.name }))}
        googleUrl={getSetting("googleReviewsUrl", "") || GOOGLE_REVIEWS_FALLBACK} />

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 mt-20">
        <SectionHeading eyebrow="Sawal Jawab" title="Aksar Poochay Janay Walay Sawal" />
        <div className="mt-8"><FaqList faqs={FAQS} /></div>
      </section>

      {/* FINAL CTA */}
      <section className="max-w-7xl mx-auto px-4 mt-20">
        <div data-ambient className="ah-hex ah-live relative overflow-hidden bg-[#f3ecd7] border border-[#ddd6b8] rounded-[2rem] px-6 py-12 text-center reveal">
          <span className="ah-drip" style={{ left: "12%", top: "8%" }} aria-hidden />
          <span className="ah-drip" style={{ right: "14%", top: "2%", animationDelay: "2.6s" }} aria-hidden />
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#14532d]">Free Delivery · Cash on Delivery</h2>
          <p className="text-[#2d5a3d] mt-3 max-w-xl mx-auto">Order karein, parcel check karein, phir pay karein. Delivery poore Pakistan mein bilkul free.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <Link href="/shop" className="ah-btn ah-pulse-glow bg-[#a87b12] hover:bg-[#8a6508] text-white font-bold px-8 py-4 rounded-full">Abhi Shop Karein</Link>
            <a href={waLink("Assalam o Alaikum! Mujhe order karna hai.")} target="_blank" className="ah-btn bg-[#1faa55] hover:bg-[#178a44] text-white font-bold px-8 py-4 rounded-full">WhatsApp: {SITE.phone}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
