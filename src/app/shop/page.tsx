import Link from "next/link";
import { getProducts } from "@/lib/db";
import { ProductCard, TrustBar, SectionHeading } from "@/components/ui";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Shop — Shahad, Desi Ghee, Panjiri, Shilajit",
  description: "AL HILAL ORGANIC FOOD ki sab products: Chhoti Makhi Shahad, Desi Ghee, Dry Fruits Honey, Shahi Panjiri, Shilajit. Free delivery + COD all Pakistan.",
};

const CATS = ["All", "Honey", "Desi Ghee", "Panjiri", "Shilajit"];

export default async function Shop({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const all = getProducts();
  const active = CATS.includes(cat || "") ? cat! : "All";
  const products = active === "All" ? all : all.filter((p) => p.category === active);
  return (
    <div>
      {/* Page hero band */}
      <section data-ambient className="ah-hex ah-live relative overflow-hidden bg-[#fbf0d8]/70 border-b border-[#ecdcc0]">
        <span className="ah-drip" style={{ left: "8%", top: "10%" }} aria-hidden />
        <span className="ah-drip" style={{ right: "9%", top: "4%", animationDelay: "2.2s" }} aria-hidden />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <p style={{ "--d": ".05s" } as any} className="ah-hero-item tracking-[.3em] text-[#b97a1e] font-bold text-xs uppercase">Al Hilal Organic Food</p>
          <h1 style={{ "--d": ".16s" } as any} className="ah-hero-item font-serif text-4xl sm:text-5xl font-bold text-[#4a2c14] mt-2">Shop All Products</h1>
          <p style={{ "--d": ".3s" } as any} className="ah-hero-item text-xl text-[#8a5a1d] mt-2" dir="rtl" lang="ur">ہماری تمام خالص مصنوعات</p>
          <p style={{ "--d": ".42s" } as any} className="ah-hero-item text-[#6b4a26] mt-3 max-w-2xl mx-auto">
            Khalis chhoti makhi shahad, danedar desi ghee, dry fruits honey, shahi panjiri aur shilajit.
            Har product par free delivery aur Cash on Delivery — pehle check, phir pay.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4">
        <section className="mt-10"><TrustBar /></section>

        {/* Category filter pills */}
        <nav className="reveal flex flex-wrap justify-center gap-2 mt-10" aria-label="Category">
          {CATS.map((c) => (
            <Link key={c} href={c === "All" ? "/shop" : `/shop?cat=${encodeURIComponent(c)}`}
              className={`ah-pill px-5 py-2.5 rounded-full border-2 font-semibold text-sm ${active === c ? "bg-[#4a2c14] text-white border-[#4a2c14]" : "bg-white border-[#d9c39a] text-[#5b3a1a] hover:border-[#b97a1e]"}`}>
              {c === "All" ? "Sab Products" : c}
            </Link>
          ))}
        </nav>

        <section className="mt-12">
          <SectionHeading
            title={active === "All" ? "Pure Jars — Khalis aur Natural" : active}
            urdu="مکمل بوتلیں — خالص اور قدرتی"
            sub="Size card par hi chunein, price wahi dikhegi jo aap dein ge. Koi hidden charges nahi."
          />
          {products.length === 0 ? (
            <p className="text-center text-[#7a5c38] mt-10">Is category mein abhi product nahi hai. <Link href="/shop" className="underline font-bold">Sab products dekhein</Link></p>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-9">
              {products.map((p) => <ProductCard key={p.slug} p={p} />)}
            </div>
          )}
        </section>

        <section className="mt-16 bg-[#fbf0d8] border border-[#ecdcc0] rounded-[2rem] px-6 py-10 text-center reveal">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#4a2c14]">Free Delivery · Cash on Delivery</h2>
          <p className="text-[#6b4a26] mt-2">Poore Pakistan mein delivery free. Paisay parcel milne par dein.</p>
          <Link href="/honey-price-in-pakistan" className="ah-foot-link inline-block mt-5 font-bold text-[#b97a1e] underline">Honey Price in Pakistan — poori price list dekhein →</Link>
        </section>
      </div>
    </div>
  );
}
