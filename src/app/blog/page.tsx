import Link from "next/link"; import Image from "next/image";
import { getPublishedPosts } from "@/lib/db";
import { SectionHeading } from "@/components/ui";
export const dynamic = "force-dynamic";
export const metadata = { title: "Blog — Shahad, Desi Ghee Aur Shahi Panjiri Rehnumai",
  description: "PashaFood.pk blog: khalis shahad, desi ghee aur shahi panjiri ke istemal, pehchan aur rozana khane ki asaan rehnumai." };
const fmt = (iso: string | null) => iso ? new Date(iso).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" }) : "";
export default function Blog() {
  const posts = getPublishedPosts();
  return (
    <div>
      <section data-ambient className="ah-hex ah-live relative overflow-hidden bg-[#f3ecd7]/70 border-b border-[#ddd6b8]">
        <span className="ah-drip" style={{ left: "8%", top: "10%" }} aria-hidden />
        <span className="ah-drip" style={{ right: "9%", top: "4%", animationDelay: "2.2s" }} aria-hidden />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <p style={{ "--d": ".05s" } as any} className="ah-hero-item tracking-[.3em] text-[#a87b12] font-bold text-xs uppercase">PashaFood.pk Blog</p>
          <h1 style={{ "--d": ".16s" } as any} className="ah-hero-item font-serif text-4xl sm:text-5xl font-bold text-[#14532d] mt-2">Khalis Khane Ki Rehnumai</h1>
          <p style={{ "--d": ".3s" } as any} className="ah-hero-item text-[#2d5a3d] mt-3 max-w-2xl mx-auto">
            Shahad, desi ghee aur shahi panjiri — pehchan, istemal aur rozana khane ki asaan, sachhi baatein. Koi jhooti dawa-darman ki baat nahi.
          </p>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4">
        <section className="mt-12">
          <SectionHeading title="Taza Mazameen" sub="Har mazmoon PashaFood.pk Team ki taraf se." />
          {posts.length === 0 ? (
            <p className="text-center text-[#52796f] mt-10">Abhi koi mazmoon shaya nahi hua. Jald wapas check karein.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-9">
              {posts.map((post) => (
                <article key={post.slug} data-tilt-card className="reveal ah-card ah-tilt relative bg-white rounded-2xl border border-[#ddd6b8] overflow-hidden shadow-sm flex flex-col">
                  <Link href={`/blog/${post.slug}`} className="pf-imgbox relative block aspect-[4/3] overflow-hidden">
                    <Image src={post.image || "/images/logo.jpg"} alt={post.title} fill sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="ah-card-img object-contain" />
                  </Link>
                  <div className="p-5 flex flex-col flex-1">
                    <p className="text-xs font-semibold text-[#52796f]">{fmt(post.publishAt || post.createdAt)} · PashaFood.pk Team</p>
                    <Link href={`/blog/${post.slug}`}><h2 className="font-serif font-bold text-[#14532d] text-xl leading-snug mt-1.5 hover:text-[#a87b12]">{post.title}</h2></Link>
                    <p className="text-sm text-[#52796f] mt-2 line-clamp-3">{post.excerpt}</p>
                    {!!post.tags && <p className="mt-3 flex flex-wrap gap-1.5">{post.tags.split(",").map(t => t.trim()).filter(Boolean).map(t =>
                      <span key={t} className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#f3ecd7] text-[#8a6d1d]">{t}</span>)}</p>}
                    <Link href={`/blog/${post.slug}`} className="ah-foot-link mt-auto pt-4 font-bold text-[#a87b12]">Poora Mazmoon Parhein →</Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
