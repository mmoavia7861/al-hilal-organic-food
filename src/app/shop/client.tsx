"use client"; import { useMemo, useState } from "react";
import { ProductCard, SectionHeading } from "@/components/ui";
import { Search } from "lucide-react";
export default function ShopClient({ products, initialCat }: { products: any[]; initialCat: string }) {
  const cats = useMemo(() => ["All", ...Array.from(new Set(products.map(p => p.category)))], [products]);
  const [cat, setCat] = useState(cats.includes(initialCat) ? initialCat : "All");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("featured");
  const shown = useMemo(() => {
    let list = products.filter(p => (cat === "All" || p.category === cat) &&
      (p.name + " " + p.urduName + " " + p.category + " " + p.shortDesc).toLowerCase().includes(q.trim().toLowerCase()));
    const minPrice = (p: any) => Math.min(...p.variants.map((v: any) => v.price));
    if (sort === "price-asc") list = [...list].sort((a, b) => minPrice(a) - minPrice(b));
    if (sort === "price-desc") list = [...list].sort((a, b) => minPrice(b) - minPrice(a));
    if (sort === "name") list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [products, cat, q, sort]);
  return (
    <>
      <div className="flex flex-col md:flex-row gap-3 mt-10 items-stretch md:items-center">
        <label className="flex-1 flex items-center gap-2 bg-white border border-[#c9bd8f] rounded-full px-4 py-1">
          <Search size={18} className="text-[#a87b12] shrink-0" />
          <input value={q} onChange={e => setQ(e.target.value)} placeholder="Product dhoondein — shahad, ghee, panjeeri…" aria-label="Search products"
            className="flex-1 min-w-0 py-2.5 bg-transparent" />
        </label>
        <label className="flex items-center gap-2 font-semibold text-sm text-[#14532d]">Sort
          <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort products"
            className="border border-[#c9bd8f] rounded-full px-4 py-2.5 bg-white font-semibold">
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Kam se Zyada</option>
            <option value="price-desc">Price: Zyada se Kam</option>
            <option value="name">Naam (A–Z)</option>
          </select>
        </label>
      </div>
      <nav className="reveal flex flex-wrap justify-center gap-2 mt-6" aria-label="Category">
        {cats.map(c => (
          <button key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
            className={`ah-pill px-5 py-2.5 rounded-full border-2 font-semibold text-sm ${cat === c ? "bg-[#14532d] text-white border-[#14532d]" : "bg-white border-[#c9bd8f] text-[#1b4332] hover:border-[#a87b12]"}`}>
            {c === "All" ? "Sab Products" : c}
          </button>
        ))}
      </nav>
      <section className="mt-12">
        <SectionHeading title={cat === "All" ? "Pure Jars — Khalis aur Natural" : cat} urdu="مکمل بوتلیں — خالص اور قدرتی"
          sub="Size card par hi chunein, price wahi dikhegi jo aap dein ge. Koi hidden charges nahi." />
        {shown.length === 0 ? (
          <p className="text-center text-[#52796f] mt-10">Kuch nahi mila. <button className="underline font-bold" onClick={() => { setQ(""); setCat("All"); }}>Sab products dekhein</button></p>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-9">
            {shown.map(p => <ProductCard key={p.slug} p={p} />)}
          </div>
        )}
      </section>
    </>
  );
}
