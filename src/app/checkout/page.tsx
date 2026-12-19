"use client"; import {useState} from "react"; import Link from "next/link"; import {useCart} from "@/components/cart"; import {rs} from "@/components/ui";
export default function Checkout(){const {items,total,clear}=useCart();const [busy,setBusy]=useState(false);const [err,setErr]=useState("");const [done,setDone]=useState<any>(null);
 async function submit(e:any){e.preventDefault();setBusy(true);setErr("");const f=new FormData(e.target);
  const res=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
   customerName:f.get("name"),phone:f.get("phone"),address:f.get("address"),city:f.get("city"),note:f.get("note"),
   items:items.map(i=>({slug:i.slug,variantLabel:i.variantLabel,qty:i.qty}))})});
  const data=await res.json();setBusy(false);
  if(!res.ok){setErr(data.error||"Order nahi ho saka, dobara try karein.");return;}
  setDone(data);clear();}
 if(done)return <div className="max-w-2xl mx-auto px-4 pt-16 text-center"><p className="text-5xl">✅</p>
  <h1 className="font-serif text-4xl font-bold text-[#4a2c14] mt-4">Order mil gaya!</h1>
  <p className="text-[#6b4a26] mt-3">Aap ka order number hai <b className="text-[#8a4b08]">{done.id}</b> — total <b>{rs(done.total)}</b> Cash on Delivery.</p>
  <p className="text-sm text-[#7a5c38] mt-2">Hum jald call/WhatsApp par confirm karein ge. Order number sambhal kar rakhein.</p>
  <Link href="/track-order" className="ah-btn inline-block mt-6 bg-[#b97a1e] text-white font-bold px-7 py-3.5 rounded-full">Order Track Karein</Link></div>;
 if(items.length===0)return <div className="max-w-3xl mx-auto px-4 pt-16 text-center"><h1 className="font-serif text-3xl font-bold text-[#4a2c14]">Cart khaali hai</h1><Link href="/shop" className="ah-btn inline-block mt-6 bg-[#b97a1e] text-white font-bold px-7 py-3.5 rounded-full">Shop Karein</Link></div>;
 const inp="w-full border border-[#d9c39a] rounded-2xl px-4 py-3 bg-white";
 return <div className="max-w-3xl mx-auto px-4 pt-10"><h1 className="font-serif text-4xl font-bold text-[#4a2c14]">Checkout — Cash on Delivery</h1>
 <p className="text-[#7a5c38] mt-2">Email ki zaroorat nahi. Bas naam, number aur pata — paisay parcel milne par.</p>
 <form onSubmit={submit} className="bg-white border border-[#ecdcc0] rounded-3xl p-6 mt-6 grid gap-4">
  <label className="grid gap-1 font-semibold text-[#4a2c14]">Poora Naam<input name="name" required className={inp} placeholder="e.g. Muhammad Ahmed"/></label>
  <label className="grid gap-1 font-semibold text-[#4a2c14]">Mobile / WhatsApp Number<input name="phone" required pattern="[0-9+ -]{10,15}" className={inp} placeholder="03XX-XXXXXXX"/></label>
  <label className="grid gap-1 font-semibold text-[#4a2c14]">Poora Pata<textarea name="address" required rows={2} className={inp} placeholder="Ghar, gali, mohalla, mashhoor jagah"/></label>
  <label className="grid gap-1 font-semibold text-[#4a2c14]">Shehar<input name="city" required className={inp} placeholder="e.g. Lahore"/></label>
  <label className="grid gap-1 font-semibold text-[#4a2c14]">Note (optional)<input name="note" className={inp} placeholder="Koi khaas baat?"/></label>
  <div className="border-t border-[#f0e2c8] pt-4">{items.map((i,idx)=><p key={idx} className="flex justify-between text-sm py-0.5"><span>{i.name} ({i.variantLabel}) × {i.qty}</span><span>{rs(i.price*i.qty)}</span></p>)}
  <p className="flex justify-between text-sm py-0.5"><span>Delivery</span><b className="text-green-800">FREE</b></p>
  <p className="flex justify-between font-bold text-lg pt-2"><span>Total (COD)</span><span className="text-[#8a4b08]">{rs(total)}</span></p></div>
  {err&&<p className="text-red-700 font-semibold">{err}</p>}
  <button disabled={busy} className="ah-btn bg-[#b97a1e] hover:bg-[#9c6413] disabled:opacity-60 text-white font-bold py-4 rounded-full">{busy?"Order ho raha hai…":"Order Confirm Karein"}</button>
 </form></div>;}
