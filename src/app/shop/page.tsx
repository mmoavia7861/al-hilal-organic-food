import Link from "next/link";
import { getProducts } from "@/lib/db";
import { TrustBar } from "@/components/ui";
import ShopClient from "./client";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Shop — Shahad, Desi Ghee, Panjiri, Shilajit",
  description: "PashaFood.pk ki sab products: Small Bee Honey, Big Bee Honey, Pure Desi Ghee, Pure Shilajit, Fresh Butter, Nuts Honey, Alsi Balls, Shahi Panjiri. Free delivery + COD all Pakistan.",
};

export default async function Shop({ searchParams }: { searchParams: Promise<{ cat?: string }> }) {
  const { cat } = await searchParams;
  const all = getProducts();
  return (
    <div>
      <section data-ambient className="ah-hex ah-live relative overflow-hidden bg-[#f3ecd7]/70 border-b border-[#ddd6b8]">
        <span className="ah-drip" style={{ left: "8%", top: "10%" }} aria-hidden />
        <span className="ah-drip" style={{ right: "9%", top: "4%", animationDelay: "2.2s" }} aria-hidden />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <p style={{ "--d": ".05s" } as any} className="ah-hero-item tracking-[.3em] text-[#a87b12] font-bold text-xs uppercase">PashaFood.pk</p>
          <h1 style={{ "--d": ".16s" } as any} className="ah-hero-item font-serif text-4xl sm:text-5xl font-bold text-[#14532d] mt-2">Shop All Products</h1>
          <p style={{ "--d": ".3s" } as any} className="ah-hero-item text-xl text-[#8a6d1d] mt-2" dir="rtl" lang="ur">ہماری تمام خالص مصنوعات</p>
          <p style={{ "--d": ".42s" } as any} className="ah-hero-item text-[#2d5a3d] mt-3 max-w-2xl mx-auto">
            Khalis shahad, danedar desi ghee, nuts honey, shahi panjiri, alsi balls, fresh butter aur shilajit.
            Har product par free delivery aur Cash on Delivery — pehle check, phir pay.
          </p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4">
        <section className="mt-10"><TrustBar /></section>
        <ShopClient products={all} initialCat={cat || "All"} />
        <section className="mt-16 bg-[#f3ecd7] border border-[#ddd6b8] rounded-[2rem] px-6 py-10 text-center reveal">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14532d]">Free Delivery · Cash on Delivery</h2>
          <p className="text-[#2d5a3d] mt-2">Poore Pakistan mein delivery free. Paisay parcel milne par dein.</p>
          <Link href="/honey-price-in-pakistan" className="ah-foot-link inline-block mt-5 font-bold text-[#a87b12] underline">Honey Price in Pakistan — poori price list dekhein →</Link>
        </section>
      </div>
    </div>
  );
}
