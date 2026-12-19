"use client"; import Image from "next/image"; import Link from "next/link"; import {useCart} from "@/components/cart"; import {rs} from "@/components/ui"; import {waLink} from "@/lib/site"; import {Trash2,MessageCircle} from "lucide-react";
export default function Cart(){const {items,setQty,remove,total}=useCart();
 if(items.length===0)return <div className="max-w-3xl mx-auto px-4 pt-16 text-center"><h1 className="font-serif text-4xl font-bold text-[#4a2c14]">Cart khaali hai</h1><p className="text-[#7a5c38] mt-3">Kuch khalis sa chunein.</p><Link href="/shop" className="ah-btn inline-block mt-6 bg-[#b97a1e] text-white font-bold px-7 py-3.5 rounded-full">Shop Karein</Link></div>;
 const waMsg="Assalam o Alaikum! Mujhe order karna hai:\n"+items.map(i=>`${i.name} (${i.variantLabel}) x ${i.qty} = ${rs(i.price*i.qty)}`).join("\n")+`\nTotal: ${rs(total)} (Free delivery + COD)`;
 return <div className="max-w-4xl mx-auto px-4 pt-10"><h1 className="font-serif text-4xl font-bold text-[#4a2c14]">Aap ki Cart</h1>
 <div className="grid gap-3 mt-6">{items.map((i,idx)=><div key={idx} className="bg-white border border-[#ecdcc0] rounded-3xl p-4 flex gap-4 items-center">
  <div className="relative w-20 h-20 rounded-2xl overflow-hidden shrink-0"><Image src={i.image} alt={i.name} fill sizes="80px" className="object-cover"/></div>
  <div className="flex-1"><b className="text-[#4a2c14]">{i.name}</b><p className="text-sm text-[#7a5c38]">{i.variantLabel} · {rs(i.price)}</p>
  <div className="flex items-center gap-2 mt-2"><button aria-label="Kam" className="ah-pill w-8 h-8 rounded-full border border-[#d9c39a]" onClick={()=>setQty(idx,i.qty-1)}>−</button><b>{i.qty}</b>
  <button aria-label="Zyada" className="ah-pill w-8 h-8 rounded-full border border-[#d9c39a]" onClick={()=>setQty(idx,i.qty+1)}>+</button></div></div>
  <div className="text-right"><p className="font-bold text-[#8a4b08]">{rs(i.price*i.qty)}</p>
  <button aria-label="Remove" onClick={()=>remove(idx)} className="text-red-700 mt-2"><Trash2 size={18}/></button></div></div>)}</div>
 <div className="bg-white border border-[#ecdcc0] rounded-3xl p-5 mt-6">
  <p className="flex justify-between"><span>Subtotal</span><b>{rs(total)}</b></p>
  <p className="flex justify-between mt-1"><span>Delivery</span><b className="text-green-800">FREE</b></p>
  <p className="flex justify-between mt-2 pt-2 border-t border-[#f0e2c8] text-lg"><span>Total (COD)</span><b className="text-[#8a4b08]">{rs(total)}</b></p>
  <Link href="/checkout" className="ah-btn block text-center mt-5 bg-[#b97a1e] hover:bg-[#9c6413] text-white font-bold py-3.5 rounded-full">Checkout — Cash on Delivery</Link>
  <a href={waLink(waMsg)} target="_blank" className="ah-btn mt-3 flex justify-center gap-2 bg-[#1faa55] text-white font-bold py-3.5 rounded-full"><MessageCircle/> WhatsApp par Order Bhejein</a>
 </div></div>;}
