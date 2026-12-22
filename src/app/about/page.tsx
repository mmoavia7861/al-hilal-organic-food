import Image from "next/image"; import {TrustBar} from "@/components/ui";
export const metadata={title:"About Us — Hamari Kahani",description:"PashaFood.pk, Paradise City Jhang. Pure – Natural – Premium."};
export default function About(){return <div className="max-w-5xl mx-auto px-4 pt-10">
<h1 style={{ "--d": ".05s" } as any} className="ah-hero-item font-serif text-4xl font-bold text-[#14532d]">Hamari Kahani</h1>
<p style={{ "--d": ".18s" } as any} className="ah-hero-item text-lg text-[#2d5a3d] mt-4 leading-relaxed"><b>PashaFood.pk</b> Paradise City, Jhang se hai. Hamara waada teen lafzon mein hai: <b>Pure – Natural – Premium</b>. EST 2024 se hamara aik hi usool hai: jo label par likha hai, jar mein wahi hai.</p>
<div className="grid md:grid-cols-2 gap-4 mt-8">
 <div className="ah-mask reveal relative aspect-[4/3] rounded-3xl overflow-hidden"><Image src="/images/logo.jpg" alt="PashaFood logo" fill sizes="50vw" className="object-cover" data-parallax="6"/></div>
 <div className="ah-mask reveal relative aspect-[4/3] rounded-3xl overflow-hidden"><Image src="/images/pure-honey.jpg" alt="PashaFood Pure Honey" fill sizes="50vw" className="object-cover" data-parallax="6"/></div>
</div>
<p className="reveal text-[#2d5a3d] mt-8 leading-relaxed">Hum khalis shahad, desi ghee, premium honey nuts, panjeeri, white makhan butter aur shilajit poore Pakistan mein bhejte hain — wholesale bhi, retail bhi. Har parcel par free delivery, payment Cash on Delivery, aur purity par money-back guarantee.</p>
<div className="mt-8"><TrustBar/></div></div>;}
