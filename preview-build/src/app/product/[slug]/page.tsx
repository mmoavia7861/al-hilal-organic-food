import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, getProducts, getApprovedReviews, getSetting, rs } from "@/lib/db";
import BuyBox from "@/components/buybox";
import Gallery from "@/components/gallery";
import { ProductCard, SectionHeading, FaqList } from "@/components/ui";
import ReviewsSection from "@/components/reviews";
import { GOOGLE_REVIEWS_FALLBACK } from "@/lib/site";


export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  return p
    ? {
        title: `${p.name} — ${rs(p.variants[p.variants.length - 1].price)}`,
        description: p.shortDesc + " Free delivery + COD all Pakistan.",
        openGraph: { images: [p.image] },
      }
    : {};
}

export function generateStaticParams(){return [...getProducts().map(p=>({slug:p.slug})),...["pure-honey","premium-honey-nuts","white-makhan-butter","panjeeri"].map(slug=>({slug}))];}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p || !p.active) notFound();
  const others = getProducts().filter((x) => x.slug !== slug).slice(0, 3);
  const images = [p.image, ...p.gallery.filter((g) => g !== p.image)];
  const priceLine = p.variants.map((v) => `${v.label} ${rs(v.price)}`).join(", ");
  const faqs: [string, string][] = [
    [`${p.name} ki price kya hai?`, `${p.name}: ${priceLine}. Har size par free delivery aur Cash on Delivery shamil hai — koi hidden charges nahi.`],
    ["Delivery aur payment kaisay hogi?", "Delivery poore Pakistan mein bilkul free hai. Payment Cash on Delivery hai: pehle parcel check karein, phir paisay dein."],
    ["Agar pasand na aaye to?", "Hum money-back guarantee dete hain. Purity par shak ho to WhatsApp 0317-4262273 par rabta karein."],
    ...(p.category === "Honey"
      ? [["Shahad jam jaye (crystallise ho) to kya ye nakli hai?", "Nahi. Khalis shahad thanday mausam mein jam sakta hai, ye qudrati hai. Band jar ko garam (ubaltay nahi) pani mein rakhein, shahad dobara patla ho jaye ga. Note: shahad 1 saal se kam umar bachon ko na dein."] as [string, string]]
      : []),
    ["Wholesale mein milega?", "Ji haan, wholesale + retail dono available hain. Wholesale rates ke liye WhatsApp 0317-4262273 par message karein."],
  ];
  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.shortDesc,
    image: p.image,
    brand: { "@type": "Brand", name: "PashaFood.pk" },
    offers: p.variants.map((v) => ({
      "@type": "Offer", priceCurrency: "PKR", price: v.price,
      availability: "https://schema.org/InStock", name: v.label,
    })),
  };
  const faqSchema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <div className="max-w-7xl mx-auto px-4 pt-6">
      <p className="text-sm text-[#52796f]">
        <Link href="/" className="hover:underline">Home</Link> / <Link href="/shop" className="hover:underline">Shop</Link> /{" "}
        <Link href={`/shop?cat=${encodeURIComponent(p.category)}`} className="hover:underline">{p.category}</Link> / <span className="text-[#14532d] font-medium">{p.name}</span>
      </p>

      <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mt-5">
        {/* Gallery left */}
        <Gallery images={images} name={p.name} category={p.category} />

        {/* Details right */}
        <div>
          <p style={{ "--d": ".05s" } as any} className="ah-hero-item inline-block bg-[#f3ecd7] border border-[#ddd6b8] text-[#14532d] text-xs font-bold tracking-wide uppercase px-3 py-1.5 rounded-full">
            {p.category} · Free Delivery · COD
          </p>
          <p style={{ "--d": ".14s" } as any} className="ah-hero-item text-2xl text-[#8a6d1d] mt-4" dir="rtl" lang="ur">{p.urduName}</p>
          <h1 style={{ "--d": ".22s" } as any} className="ah-hero-item font-serif text-4xl sm:text-[2.6rem] font-bold text-[#14532d] leading-tight mt-1">{p.name}</h1>
          <p style={{ "--d": ".32s" } as any} className="ah-hero-item text-[#2d5a3d] mt-3 leading-relaxed">{p.shortDesc} Pure – Natural – Premium. We never compromise on quality or quantity.</p>
          <div style={{ "--d": ".42s" } as any} className="ah-hero-item mt-6"><BuyBox p={p} /></div>
        </div>
      </div>

      {/* Description / usage / delivery accordions */}
      <section className="grid lg:grid-cols-2 gap-10 mt-16 reveal">
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14532d]">{p.name} — Tafseel</h2>
          <p className="text-[#2d5a3d] mt-3 leading-relaxed">{p.description}</p>
          <p className="text-[#2d5a3d] mt-3 leading-relaxed">
            PashaFood.pk, Lahore se. Har jar par money-back guarantee, har order par free delivery aur Cash on Delivery.
            Sawal ho to WhatsApp karein: <b>0317-4262273</b>.
          </p>
          <div className="mt-6">
            <FaqList faqs={[
              ["Istemaal kaisay karein?", p.category === "Honey"
                ? "Subah garam pani ya doodh ke saath aik chammach, parathay ya toast par, ya chai mein. Jar ko band kar ke kamray ke darja-e-hararat par rakhein."
                : p.slug === "desi-ghee"
                  ? "Roti, paratha, daal, sabzi ya mithaas mein — jahan asli desi zaiqa chahiye. Bartan band rakhein."
                  : p.slug === "shahi-panjiri"
                    ? "Rozana chand chammach nashtay mein ya doodh ke saath. Sardiyon mein khaas tor par mazaydaar."
                    : "Thodi miqdar garam doodh ya pani ke saath lein. Kisi medical maslay mein pehle doctor se mashwara karein."],
              ["Delivery aur returns", "Free delivery poore Pakistan mein, payment Cash on Delivery. Ghalat ya toota hua parcel mile to foran WhatsApp par batayein. Purity par shak ho to money-back guarantee hai."],
            ]} />
          </div>
        </div>
        <div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14532d]">Aksar Poochay Janay Walay Sawal</h2>
          <div className="mt-4"><FaqList faqs={faqs} /></div>
          <p className="mt-5 bg-[#f3ecd7] border border-[#ddd6b8] rounded-2xl px-5 py-4 text-[15px] text-[#1b4332]">
            <b>Honey Price in Pakistan</b> — hamari sab products ki price list aik jagah.{" "}
            <Link href="/honey-price-in-pakistan" className="ah-foot-link font-bold text-[#a87b12] underline">Price List Dekhein →</Link>
          </p>
        </div>
      </section>

      {/* REVIEWS + GOOGLE REVIEWS */}
      <div className="-mx-4"><ReviewsSection reviews={getApprovedReviews(p.slug)}
        products={getProducts().map((x) => ({ slug: x.slug, name: x.name }))}
        fixedProduct={{ slug: p.slug, name: p.name }}
        googleUrl={getSetting("googleReviewsUrl", "") || GOOGLE_REVIEWS_FALLBACK} /></div>

      {/* Related */}
      <section className="mt-20">
        <SectionHeading eyebrow="Ye Bhi Dekhein" title="You May Also Like" sub="Sab par free delivery + Cash on Delivery." />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 mt-9">
          {others.map((x) => <ProductCard key={x.slug} p={x} />)}
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </div>
  );
}
