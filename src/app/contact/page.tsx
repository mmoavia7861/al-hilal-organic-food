import {SITE,waLink} from "@/lib/site"; import {Phone,MapPin,MessageCircle,Camera,Music2} from "lucide-react";
export const metadata={title:"Contact — Rabta Karein",description:"AL HILAL ORGANIC FOOD, Paradise City Jhang. Phone/WhatsApp 0315-6029187."};
export default function Contact(){const cards=[
 [MapPin,"Address",SITE.address,null],[Phone,"Phone / WhatsApp",SITE.phone,`tel:${SITE.phone}`],
 [MessageCircle,"WhatsApp Order","Message bhejein, order confirm karein",waLink("Assalam o Alaikum! Mujhe order karna hai.")],
 [Camera,"Instagram","@usamakhan044930",SITE.instagram],[Music2,"TikTok","@usama.usama21",SITE.tiktok]] as const;
 return <div className="max-w-4xl mx-auto px-4 pt-10"><h1 style={{ "--d": ".05s" } as any} className="ah-hero-item font-serif text-4xl font-bold text-[#4a2c14]">Rabta Karein</h1>
 <p style={{ "--d": ".18s" } as any} className="ah-hero-item text-[#7a5c38] mt-2">Order, wholesale ya koi bhi sawal — hum hazir hain.</p>
 <div className="grid sm:grid-cols-2 gap-4 mt-8">{cards.map(([Icon,t,s,href])=>{const inner=<><Icon className="text-[#b97a1e]"/><div><b className="text-[#4a2c14]">{t}</b><p className="text-sm text-[#7a5c38]">{s}</p></div></>;
  return href?<a key={t} href={href} target={href.startsWith("http")?"_blank":undefined} className="reveal ah-card bg-white border border-[#ecdcc0] rounded-3xl p-5 flex gap-4 items-center">{inner}</a>
  :<div key={t} className="reveal ah-card bg-white border border-[#ecdcc0] rounded-3xl p-5 flex gap-4 items-center">{inner}</div>;})}</div></div>;}
