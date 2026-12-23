"use client"; import Image from "next/image"; import Link from "next/link"; import {useState} from "react";
import {useCart} from "@/components/cart"; import {rs} from "@/components/ui"; import PromoField from "@/components/promo";
import {Trash2,MessageCircle} from "lucide-react";
export default function CartClient({settings}:{settings:any}){const {items,setQty,remove,total}=useCart();
 const [discount,setDiscount]=useState(0);const [promoCode,setPromoCode]=useState("");
 if(items.length===0)return <div className="max-w-3xl mx-auto px-4 pt-16 text-center"><h1 className="font-serif text-4xl font-bold text-[#14532d]">Cart khaali hai</h1><p className="text-[#52796f] mt-3">Kuch khalis sa chunein.</p><Link href="/shop" className="ah-btn inline-block mt-6 bg-[#a87b12] text-white font-bold px-7 py-3.5 rounded-full">Shop Karein</Link></div>;
 const delivery=(settings.deliveryCharge>0&&!(settings.freeDeliveryThreshold>0&&total>=settings.freeDeliveryThreshold))?settings.deliveryCharge:0;
 const grand=Math.max(0,total-discount+delivery);
 const waMsg="Assalam o Alaikum! Mujhe order karna hai:\n"+items.map(i=>`${i.name} (${i.variantLabel}) x ${i.qty} = ${rs(i.price*i.qty)}`).join("\n")
  +(discount>0?`\nPromo ${promoCode}: -${rs(discount)}`:promoCode?`\nPromo code: ${promoCode} (please verify)`:"")+`\nDelivery: ${delivery>0?rs(delivery):"FREE"}\nTotal: ${rs(grand)} (COD)`;
 const wa=`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(waMsg)}`;
 return <div className="max-w-4xl mx-auto px-4 pt-10"><h1 className="font-serif text-4xl font-bold text-[#14532d]">Aap ki Cart</h1>
 <div className="grid gap-3 mt-6">{items.map((i,idx)=><div key={idx} className="bg-white border border-[#ddd6b8] rounded-3xl p-4 flex gap-4 items-center">
  <div className="pf-imgbox relative w-20 h-20 rounded-2xl overflow-hidden shrink-0"><Image src={i.image} alt={i.name} fill sizes="80px" className="object-contain"/></div>
  <div className="flex-1"><b className="text-[#14532d]">{i.name}</b><p className="text-sm text-[#52796f]">{i.variantLabel} · {rs(i.price)}</p>
  <div className="flex items-center gap-2 mt-2"><button aria-label="Kam" className="ah-pill w-8 h-8 rounded-full border border-[#c9bd8f]" onClick={()=>setQty(idx,i.qty-1)}>−</button><b>{i.qty}</b>
  <button aria-label="Zyada" className="ah-pill w-8 h-8 rounded-full border border-[#c9bd8f]" onClick={()=>setQty(idx,i.qty+1)}>+</button></div></div>
  <div className="text-right"><p className="font-bold text-[#14532d]">{rs(i.price*i.qty)}</p>
  <button aria-label="Remove" onClick={()=>remove(idx)} className="text-red-700 mt-2"><Trash2 size={18}/></button></div></div>)}</div>
 <div className="bg-white border border-[#ddd6b8] rounded-3xl p-5 mt-6">
  <p className="flex justify-between"><span>Subtotal</span><b>{rs(total)}</b></p>
  <PromoField subtotal={total} onDiscount={(d,c)=>{setDiscount(d);setPromoCode(c);}}/>
  {discount>0&&<p className="flex justify-between mt-3 text-green-800"><span>Promo discount ({promoCode})</span><b>− {rs(discount)}</b></p>}
  <p className="flex justify-between mt-1"><span>Delivery</span>{delivery>0?<b>{rs(delivery)}</b>:<b className="text-green-800">FREE</b>}</p>
  {settings.deliveryCharge>0&&settings.freeDeliveryThreshold>0&&delivery>0&&<p className="text-sm text-[#52796f] mt-1">{rs(settings.freeDeliveryThreshold)} ya zyada ke order par delivery FREE hai.</p>}
  <p className="flex justify-between mt-2 pt-2 border-t border-[#f0e2c8] text-lg"><span>Total (COD)</span><b className="text-[#14532d]">{rs(grand)}</b></p>
  {settings.codEnabled
   ?<Link href="/checkout" className="ah-btn block text-center mt-5 bg-[#a87b12] hover:bg-[#8a6508] text-white font-bold py-3.5 rounded-full">Checkout — Cash on Delivery</Link>
   :<p className="mt-5 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl px-4 py-3 font-semibold text-center">Cash on Delivery filhal band hai — WhatsApp par order karein.</p>}
  <a href={wa} target="_blank" className="ah-btn mt-3 flex justify-center gap-2 bg-[#1faa55] text-white font-bold py-3.5 rounded-full"><MessageCircle/> WhatsApp par Order Bhejein</a>
 </div></div>;}
