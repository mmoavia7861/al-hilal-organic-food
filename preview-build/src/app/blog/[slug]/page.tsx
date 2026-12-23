import Link from "next/link"; import Image from "next/image";
import { notFound } from "next/navigation";
import { getPublishedPost, getPublishedPosts, getProducts } from "@/lib/db";
import { ProductCard, SectionHeading } from "@/components/ui";
import { SITE } from "@/lib/site";
export function generateStaticParams(){return getPublishedPosts().map(p=>({slug:p.slug}));}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = getPublishedPost(slug);
  return post ? { title: post.title, description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, images: [post.image || "/images/logo.jpg"], type: "article" } } : {};
}
const fmt = (iso: string | null) => iso ? new Date(iso).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" }) : "";
export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const post = getPublishedPost(slug);
  if (!post) notFound();
  const tags = (post.tags || "").toLowerCase();
  const related = getProducts().filter(p =>
    tags.includes(p.category.toLowerCase()) || tags.includes(p.slug.split("-")[0]) ||
    (tags.includes("shahad") && p.category === "Honey") || (tags.includes("ghee") && p.category === "Desi Ghee") ||
    (tags.includes("panjeeri") && p.category === "Panjiri")).slice(0, 3);
  const relatedProducts = related.length ? related : getProducts().slice(0, 3);
  const more = getPublishedPosts().filter(x => x.slug !== slug).slice(0, 3);
  const shareUrl = `${SITE.url}/blog/${post.slug}`;
  const schema = { "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt,
    image: post.image, datePublished: post.publishAt || post.createdAt, author: { "@type": "Organization", name: "PashaFood.pk Team" } };
  return (
    <div className="max-w-7xl mx-auto px-4 pt-6">
      <p className="text-sm text-[#52796f]"><Link href="/" className="hover:underline">Home</Link> / <Link href="/blog" className="hover:underline">Blog</Link> / <span className="text-[#14532d] font-medium">{post.title}</span></p>
      <article className="max-w-3xl mx-auto mt-6">
        <p className="text-sm font-semibold text-[#52796f]">{fmt(post.publishAt || post.createdAt)} · PashaFood.pk Team</p>
        <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#14532d] leading-tight mt-2">{post.title}</h1>
        {!!post.excerpt && <p className="text-lg text-[#2d5a3d] mt-3 leading-relaxed">{post.excerpt}</p>}
        <div className="pf-imgbox relative aspect-[4/5] max-w-[600px] mx-auto w-full rounded-[2rem] overflow-hidden mt-7">
          <Image src={post.image || "/images/logo.jpg"} alt={post.title} fill sizes="(max-width:768px) 100vw, 768px" className="object-contain" priority />
        </div>
        <div className="mt-8 grid gap-5 text-[17px] leading-relaxed text-[#2d5a3d]">
          {post.body.split(/\n\s*\n/).map((para, i) => <p key={i}>{para.trim()}</p>)}
        </div>
        {!!post.tags && <p className="mt-8 flex flex-wrap gap-1.5">{post.tags.split(",").map(t => t.trim()).filter(Boolean).map(t =>
          <span key={t} className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#f3ecd7] text-[#8a6d1d]">{t}</span>)}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <a target="_blank" rel="noopener noreferrer"
            href={`https://wa.me/?text=${encodeURIComponent(post.title + " — " + shareUrl)}`}
            className="ah-btn bg-[#1faa55] hover:bg-[#178a44] text-white font-bold px-6 py-3 rounded-full">WhatsApp par Share Karein</a>
          <Link href="/shop" className="ah-btn bg-[#a87b12] hover:bg-[#8a6508] text-white font-bold px-6 py-3 rounded-full">Shop Karein</Link>
        </div>
      </article>
      <section className="mt-20">
        <SectionHeading eyebrow="Mazmoon Se Mutaliq" title="Ye Products Dekhein" sub="Sab par free delivery + Cash on Delivery." />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-9">
          {relatedProducts.map(p => <ProductCard key={p.slug} p={p} />)}
        </div>
      </section>
      {more.length > 0 && (
        <section className="mt-16 max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl font-bold text-[#14532d]">Aur Mazameen</h2>
          <div className="grid gap-3 mt-4">{more.map(x => (
            <Link key={x.slug} href={`/blog/${x.slug}`} className="bg-white border border-[#ddd6b8] rounded-2xl p-4 flex justify-between gap-3 hover:shadow">
              <span className="font-semibold text-[#14532d]">{x.title}</span><span className="text-sm text-[#52796f] shrink-0">{fmt(x.publishAt || x.createdAt)}</span>
            </Link>))}</div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}
