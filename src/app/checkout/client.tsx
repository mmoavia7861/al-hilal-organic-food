"use client"; import {useState} from "react"; import Link from "next/link";
import {useCart} from "@/components/cart"; import {rs} from "@/components/ui"; import PromoField from "@/components/promo";
export default function CheckoutClient({settings}:{settings:any}){const {items,total,clear}=useCart();
 const [busy,setBusy]=useState(false);const [err,setErr]=useState("");const [done,setDone]=useState<any>(null);
 const [discount,setDiscount]=useState(0);const [promoCode,setPromoCode]=useState("");
 const delivery=(settings.deliveryCharge>0&&!(settings.freeDeliveryThreshold>0&&total>=settings.freeDeliveryThreshold))?settings.deliveryCharge:0;
 const grand=Math.max(0,total-discount+delivery);
 async function submit(e:any){e.preventDefault();setBusy(true);setErr("");const f=new FormData(e.target);
  const res=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
   customerName:f.get("name"),phone:f.get("phone"),address:f.get("address"),city:f.get("city"),note:f.get("note")||undefined,
   promoCode:promoCode||undefined,
   items:items.map(i=>({slug:i.slug,variantLabel:i.variantLabel,qty:i.qty}))})});
  const data=await res.json().catch(()=>({}));setBusy(false);
  if(!res.ok){setErr(data.error||"Your order could not be placed. Please try again.");return;}
  try{localStorage.removeItem("pf_promo");}catch{}
  setDone(data);clear();}
 if(done)return <div className="max-w-2xl mx-auto px-4 pt-16 text-center"><p className="text-5xl">✅</p>
  <h1 className="font-serif text-4xl font-bold text-[#14532d] mt-4">Order received!</h1>
  <p className="text-[#2d5a3d] mt-3">Your order number is <b className="text-[#14532d]">{done.id}</b> — total <b>{rs(done.total)}</b> Cash on Delivery.</p>
  {done.discount>0&&<p className="text-sm text-green-800 mt-1">You saved {rs(done.discount)} with promo {done.promoCode} ✓</p>}
  <p className="text-sm text-[#52796f] mt-2">We will confirm your order soon by call/WhatsApp. Please keep your order number safe.</p>
  <Link href="/track-order" className="ah-btn inline-block mt-6 bg-[#a87b12] text-white font-bold px-7 py-3.5 rounded-full">Track Your Order</Link></div>;
 if(items.length===0)return <div className="max-w-3xl mx-auto px-4 pt-16 text-center"><h1 className="font-serif text-3xl font-bold text-[#14532d]">Your cart is empty</h1><Link href="/shop" className="ah-btn inline-block mt-6 bg-[#a87b12] text-white font-bold px-7 py-3.5 rounded-full">Shop Now</Link></div>;
 const inp="w-full border border-[#c9bd8f] rounded-2xl px-4 py-3 bg-white";
 return <div className="max-w-3xl mx-auto px-4 pt-10"><h1 className="font-serif text-4xl font-bold text-[#14532d]">Checkout — Cash on Delivery</h1>
 <p className="text-[#52796f] mt-2">No email needed. Just your name, number and address — pay when your parcel arrives.</p>
 {!settings.codEnabled&&<p className="mt-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl px-4 py-3 font-semibold">
  Cash on Delivery is currently unavailable. To order, message us on WhatsApp: <a className="underline" target="_blank" href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent("Hello! I would like to place an order.")}`}>{settings.whatsappNumber}</a></p>}
 <form onSubmit={submit} className="bg-white border border-[#ddd6b8] rounded-3xl p-4 sm:p-6 mt-6 grid grid-cols-[minmax(0,1fr)] gap-4">
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">Full Name<input name="name" required className={inp} placeholder="e.g. Muhammad Ahmed"/></label>
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">Mobile / WhatsApp Number<input name="phone" required pattern="[0-9+ -]{10,15}" className={inp} placeholder="03XX-XXXXXXX"/></label>
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">Complete Address<textarea name="address" required rows={2} className={inp} placeholder="House, street, area, nearest landmark"/></label>
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">City<input name="city" required className={inp} placeholder="e.g. Lahore"/></label>
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">Note (optional)<input name="note" className={inp} placeholder="Anything special?"/></label>
  <div className="border-t border-[#f0e2c8] pt-4">{items.map((i,idx)=><p key={idx} className="flex justify-between gap-3 text-sm py-0.5"><span className="min-w-0">{i.name} ({i.variantLabel}) × {i.qty}</span><span>{rs(i.price*i.qty)}</span></p>)}
  <p className="flex justify-between text-sm py-0.5"><span>Subtotal</span><span>{rs(total)}</span></p>
  <PromoField subtotal={total} onDiscount={(d,c)=>{setDiscount(d);setPromoCode(c);}}/>
  {discount>0&&<p className="flex justify-between text-sm py-0.5 mt-3 text-green-800"><span>Promo discount ({promoCode})</span><span>− {rs(discount)}</span></p>}
  <p className="flex justify-between text-sm py-0.5"><span>Delivery</span>{delivery>0?<span>{rs(delivery)}</span>:<b className="text-green-800">FREE</b>}</p>
  <p className="flex justify-between font-bold text-lg pt-2"><span>Total (COD)</span><span className="text-[#14532d]">{rs(grand)}</span></p></div>
  {err&&<p className="text-red-700 font-semibold" role="alert">{err}</p>}
  <button disabled={busy||!settings.codEnabled} className="ah-btn bg-[#a87b12] hover:bg-[#8a6508] disabled:opacity-60 text-white font-bold py-4 rounded-full">{busy?"Placing your order…":settings.codEnabled?"Confirm Order":"COD Currently Unavailable"}</button>
 </form></div>;}
