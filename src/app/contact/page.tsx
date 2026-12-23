import {SITE,waLink} from "@/lib/site"; import {Phone,MapPin,MessageCircle,Camera,ThumbsUp} from "lucide-react";
export const metadata={title:"Contact — Rabta Karein",description:"PashaFood.pk, Paradise City Jhang. Phone/WhatsApp 0317-4262273."};
export default function Contact(){const cards=[
 [MapPin,"Address",SITE.address,null],[Phone,"Phone / WhatsApp",SITE.phone,`tel:${SITE.phone}`],
 [MessageCircle,"WhatsApp Order","Message bhejein, order confirm karein",waLink("Assalam o Alaikum! Mujhe order karna hai.")],
 [Camera,"Instagram","@pashafood.pk",SITE.instagram],[ThumbsUp,"Facebook","PashaFood.pk",SITE.facebook]] as const;
 return <div className="max-w-4xl mx-auto px-4 pt-10"><h1 style={{ "--d": ".05s" } as any} className="ah-hero-item font-serif text-4xl font-bold text-[#14532d]">Rabta Karein</h1>
 <p style={{ "--d": ".18s" } as any} className="ah-hero-item text-[#52796f] mt-2">Order, wholesale ya koi bhi sawal — hum hazir hain.</p>
 <div className="grid sm:grid-cols-2 gap-4 mt-8">{cards.map(([Icon,t,s,href])=>{const inner=<><Icon className="text-[#a87b12]"/><div><b className="text-[#14532d]">{t}</b><p className="text-sm text-[#52796f]">{s}</p></div></>;
  return href?<a key={t} href={href} target={href.startsWith("http")?"_blank":undefined} className="reveal ah-card bg-white border border-[#ddd6b8] rounded-3xl p-5 flex gap-4 items-center">{inner}</a>
  :<div key={t} className="reveal ah-card bg-white border border-[#ddd6b8] rounded-3xl p-5 flex gap-4 items-center">{inner}</div>;})}</div></div>;}
