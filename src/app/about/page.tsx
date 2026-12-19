import Image from "next/image"; import {TrustBar} from "@/components/ui";
export const metadata={title:"About Us — Hamari Kahani",description:"AL HILAL ORGANIC FOOD, Paradise City Jhang. Purity – Honesty – Quality."};
export default function About(){return <div className="max-w-5xl mx-auto px-4 pt-10">
<h1 style={{ "--d": ".05s" } as any} className="ah-hero-item font-serif text-4xl font-bold text-[#4a2c14]">Hamari Kahani</h1>
<p style={{ "--d": ".18s" } as any} className="ah-hero-item text-lg text-[#6b4a26] mt-4 leading-relaxed"><b>AL HILAL ORGANIC FOOD</b> Paradise City, Jhang se hai. Hamara waada teen lafzon mein hai: <b>Purity – Honesty – Quality</b>. Label par likha hai aur hum is par qayam hain: <i>we never compromise on quality or quantity.</i></p>
<div className="grid md:grid-cols-2 gap-4 mt-8">
 <div className="ah-mask reveal relative aspect-[4/3] rounded-3xl overflow-hidden"><Image src="/images/honeycomb.jpg" alt="Chhoti makhi ke chhattay" fill sizes="50vw" className="object-cover" data-parallax="6"/></div>
 <video className="reveal w-full aspect-[4/3] object-cover rounded-3xl shadow-xl" src="/videos/hive-2.mp4" poster="/images/hive-poster.jpg" controls muted playsInline preload="none"/>
</div>
<p className="reveal text-[#6b4a26] mt-8 leading-relaxed">Hum chhoti makhi ka shahad, khalis makhan wala desi ghee, dry fruits honey, 23 ajza wali shahi panjiri aur shilajit poore Pakistan mein bhejte hain — wholesale bhi, retail bhi. Har parcel par free delivery, payment Cash on Delivery, aur purity par money-back guarantee.</p>
<div className="mt-8"><TrustBar/></div></div>;}
