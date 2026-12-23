import Image from "next/image";
import Link from "next/link";
import { getProducts, rs } from "@/lib/db";
import { SectionHeading, FaqList, TrustBar } from "@/components/ui";
import { SITE, waLink } from "@/lib/site";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Honey Price in Pakistan 2026 — Shahad ki Qeemat",
  description: "Pakistan mein khalis shahad ki qeemat: Small Bee Honey Rs 4,000/kg, Big Bee Honey Rs 2,600/kg, Nuts Honey Rs 4,200/kg, Pure Desi Ghee Rs 3,000/kg. PashaFood.pk price list, free delivery + COD.",
};

export default function PricePage() {
  const products = getProducts();
  const faqs: [string, string][] = [
    ["Pakistan mein khalis shahad ki qeemat kya hai?", "PashaFood.pk par Small Bee Honey (Export Quality) 1 kg Rs 4,000 / 500g Rs 2,000 aur Big Bee Honey 1 kg Rs 2,600 / 500g Rs 1,300 hai, free delivery ke saath."],
    ["Desi ghee ki qeemat kya hai?", "Hamara Pure Desi Ghee 1 kg Rs 3,000 aur 500g Rs 1,500 hai. Fresh Butter 500g Rs 1,000 / 1 kg Rs 2,000 hai."],
    ["Khalis shahad kaisay pehchanein?", "Asli shahad garha hota hai aur khushboo phoolon jaisi hoti hai, lekin ghar ke test purity sabit nahi karte. Sab se bara saboot bharosa hai — is liye hum pehle check, phir pay aur money-back guarantee dete hain."],
    ["Delivery charges kitne hain?", "Delivery bilkul free hai, poore Pakistan mein, koi minimum order nahi. Payment Cash on Delivery hai — paisay parcel milne par dein."],
    ["Shahad jam jaye to kya ye nakli hai?", "Nahi. Khalis shahad thanday mausam mein jam (crystallise) sakta hai, ye qudrati hai. Band jar garam pani mein rakhein, dobara patla ho jaye ga. Note: shahad 1 saal se kam umar bachon ko na dein."],
    ["Order kaisay karein?", "Website par cart se order karein ya WhatsApp 0317-4262273 par message bhejein. Wholesale rates ke liye bhi isi number par rabta karein."],
  ];
  const schema = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <div>
      {/* Hero band */}
      <section data-ambient className="ah-hex ah-live relative overflow-hidden bg-[#f3ecd7]/70 border-b border-[#ddd6b8]">
        <span className="ah-drip" style={{ left: "7%", top: "12%" }} aria-hidden />
        <span className="ah-drip" style={{ right: "8%", top: "6%", animationDelay: "2.8s" }} aria-hidden />
        <div className="max-w-4xl mx-auto px-4 py-12 text-center">
          <p style={{ "--d": ".05s" } as any} className="ah-hero-item tracking-[.3em] text-[#a87b12] font-bold text-xs uppercase">PashaFood.pk · Price List</p>
          <h1 style={{ "--d": ".16s" } as any} className="ah-hero-item font-serif text-4xl sm:text-5xl font-bold text-[#14532d] mt-2">Honey Price in Pakistan (December 2026)</h1>
          <p style={{ "--d": ".3s" } as any} className="ah-hero-item text-2xl text-[#8a6d1d] mt-2" dir="rtl" lang="ur">پاکستان میں خالص شہد کی قیمت</p>
          <p style={{ "--d": ".42s" } as any} className="ah-hero-item text-[#2d5a3d] mt-4 leading-relaxed max-w-2xl mx-auto">
            Small Bee Honey, Big Bee Honey, Pure Desi Ghee, Pure Shilajit, Fresh Butter, Nuts Honey, Alsi Balls aur Shahi Panjiri ki retail qeematein —
            500g aur 1 kg dono sizes mein. Har price par <b>free home delivery</b> aur <b>Cash on Delivery</b> shamil hai.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4">
        <section className="mt-10"><TrustBar /></section>

        {/* Price table */}
        <section className="mt-14">
          <SectionHeading title="Retail Price List — Shahad, Ghee Aur Mazeed" urdu="قیمتوں کی فہرست" sub="December 2026 · Prices PashaFood.pk ki apni hain" />
          <div className="reveal overflow-x-auto mt-8 bg-white border border-[#ddd6b8] rounded-3xl shadow-sm">
            <table className="w-full text-left min-w-[560px]">
              <thead className="bg-[#14532d] text-white">
                <tr>
                  <th className="p-4 font-semibold">Product</th>
                  <th className="p-4 font-semibold">500g Price</th>
                  <th className="p-4 font-semibold">1 kg Price</th>
                  <th className="p-4"></th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => {
                  const half = p.variants.find((v) => v.label.includes("500"));
                  const full = p.variants[p.variants.length - 1];
                  return (
                    <tr key={p.slug} className="reveal ah-price-row border-t border-[#f0e2c8]">
                      <td className="p-4">
                        <Link href={`/product/${p.slug}`} className="flex items-center gap-3">
                          <span className="ah-row-thumb relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#ddd6b8]">
                            <Image src={p.image} alt={p.name} fill sizes="56px" className="object-contain" />
                          </span>
                          <span>
                            <b className="text-[#14532d] block leading-snug">{p.name}</b>
                            <span className="text-sm text-[#8a6d1d]" dir="rtl" lang="ur">{p.urduName}</span>
                          </span>
                        </Link>
                      </td>
                      <td className="p-4 font-semibold text-[#1b4332]">{half ? rs(half.price) : "—"}</td>
                      <td className="p-4 font-extrabold text-[#14532d]">
                        {full.label === "1 kg" ? rs(full.price) : `${rs(full.price)} / ${full.label}`}
                      </td>
                      <td className="p-4">
                        <Link href={`/product/${p.slug}`} className="ah-btn bg-[#a87b12] hover:bg-[#8a6508] text-white font-bold px-5 py-2.5 rounded-full text-sm whitespace-nowrap inline-block">Order</Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-[#52796f] mt-3 text-center">
            Har order par delivery free hai — jo price table mein hai, wahi aap dein ge. Wholesale rates ke liye{" "}
            <a href={waLink("Assalam o Alaikum! Mujhe wholesale rates chahiye.")} target="_blank" className="font-bold text-[#a87b12] underline">WhatsApp karein</a>.
          </p>
        </section>

        {/* Explainers */}
        <section className="mt-16 reveal">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14532d]">Small Bee Honey ki Qeemat Zyada Kyun Hai?</h2>
          <p className="text-[#2d5a3d] mt-3 leading-relaxed">
            Khalis, raw shahad kam miqdar mein milta hai aur is ki purity barqarar rakhna mehnat talab hai, is liye qeemat zyada hoti hai.
            Hum sirf <b>khalis shahad</b> bechte hain — jo label par likha hai, jar mein wahi hai.
          </p>
        </section>

        <section className="mt-12 reveal">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14532d]">Pakistan Mein Shahad ki Qeemat Kis Par Hoti Hai?</h2>
          <ul className="mt-4 grid gap-3 text-[#2d5a3d] leading-relaxed">
            {[
              ["Shahad ki qisam aur purity:", "Khalis raw shahad kam milta hai, is liye mehenga hota hai; milawat wala sasta padta hai."],
              ["Mausam:", "Har phoolon ke mausam mein zaiqa, rang aur miqdar badal jati hai."],
              ["Purity:", "Bohat sasta “shahad” aksar cheeni ke sheere ki milawat hota hai. Khalis shahad sheere wali qeemat par nahi bik sakta."],
              ["Packing aur delivery:", "Hamari har price mein free delivery shamil hai, is liye jo qeemat dikhti hai wahi aap dein ge."],
            ].map(([b, t]) => (
              <li key={b} className="reveal ah-card bg-white border border-[#ddd6b8] rounded-2xl px-5 py-4"><b className="text-[#14532d]">{b}</b> {t}</li>
            ))}
          </ul>
        </section>

        <section className="mt-12 reveal">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14532d]">Desi Ghee ki Qeemat</h2>
          <p className="text-[#2d5a3d] mt-3 leading-relaxed">
            Hamara Desi Ghee A2 Bilona, danedar aur slow cooked hai — 1 kg <b>{rs(3000)}</b>, 500g <b>{rs(1500)}</b>.
            Banaspati ghee sasta zaroor hai, lekin zaiqa aur khushboo desi ghee ki apni hai.
          </p>
        </section>

        <section className="mt-12 reveal">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#14532d]">Sahi Qeemat Par Khalis Shahad Kaisay Kharidein?</h2>
          <p className="text-[#2d5a3d] mt-3 leading-relaxed">
            Us seller se lein jo shahad ki qisam aur source saaf bataye, aur paisay parcel check karne ke baad le.
            PashaFood par Cash on Delivery hai — pehle order check karein, phir pay karein. Purity par shak ho to money-back guarantee hai.
          </p>
        </section>

        {/* FAQ */}
        <section className="mt-16">
          <SectionHeading eyebrow="Sawal Jawab" title="Frequently Asked Questions" />
          <div className="mt-8"><FaqList faqs={faqs} /></div>
        </section>

        {/* CTA */}
        <section className="mt-16 bg-[#14532d] rounded-[2rem] px-6 py-12 text-center reveal">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">Free Delivery · Cash on Delivery</h2>
          <p className="text-[#e9d9ba] mt-3">Pehle order check karein, phir pay karein. Delivery poore Pakistan mein.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <Link href="/shop" className="ah-btn bg-[#e8b34b] hover:bg-[#d9a53a] text-[#14532d] font-bold px-8 py-4 rounded-full">Shop Karein</Link>
            <a href={waLink("Assalam o Alaikum! Mujhe order karna hai.")} target="_blank" className="ah-btn bg-[#1faa55] hover:bg-[#178a44] text-white font-bold px-8 py-4 rounded-full">WhatsApp: {SITE.phone}</a>
          </div>
          <p className="text-xs text-[#c9bd8f] mt-6">Prices December 2026 ki hain aur waqt ke saath badal sakti hain. Note: shahad 1 saal se kam umar bachon ko na dein.</p>
        </section>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </div>
  );
}
