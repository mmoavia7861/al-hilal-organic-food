"use client"; import {useEffect,useRef,useState} from "react"; import Link from "next/link";
import {useCart} from "@/components/cart"; import {rs} from "@/components/ui"; import PromoField from "@/components/promo";
import {MessageCircle} from "lucide-react";
export default function CheckoutClient({settings}:{settings:any}){const {items,total,clear}=useCart();
 const [busy,setBusy]=useState(false);const [err,setErr]=useState("");const [done,setDone]=useState<any>(null);
 const [discount,setDiscount]=useState(0);const [promoCode,setPromoCode]=useState("");
 const [isPreview,setIsPreview]=useState(false);const [waFallback,setWaFallback]=useState("");
 const formRef=useRef<HTMLFormElement>(null);
 // Static preview (GitHub Pages) has no server/API, so orders go via WhatsApp.
 useEffect(()=>{setIsPreview(window.location.hostname.endsWith("github.io"));},[]);
 const delivery=(settings.deliveryCharge>0&&!(settings.freeDeliveryThreshold>0&&total>=settings.freeDeliveryThreshold))?settings.deliveryCharge:0;
 const grand=Math.max(0,total-discount+delivery);
 function typedPromo(){try{return (document.getElementById("pf-promo-input") as HTMLInputElement)?.value.trim().toUpperCase()||"";}catch{return "";}}
 function waUrl(f:FormData){const code=promoCode||typedPromo();
  const lines=["Assalam o Alaikum! I would like to place an order:","",
   ...items.map(i=>`${i.name} (${i.variantLabel}) x ${i.qty} = ${rs(i.price*i.qty)}`),"",
   `Subtotal: ${rs(total)}`];
  if(code&&discount>0)lines.push(`Promo ${code}: -${rs(discount)}`);
  else if(code)lines.push(`Promo code: ${code} (please verify)`);
  lines.push(`Delivery: ${delivery>0?rs(delivery):"FREE"}`,`Total: ${rs(grand)} (Cash on Delivery)`,"",
   `Name: ${f.get("name")||""}`,`Phone: ${f.get("phone")||""}`,
   `Address: ${f.get("address")||""}`,`City: ${f.get("city")||""}`);
  const note=String(f.get("note")||"").trim(); if(note)lines.push(`Note: ${note}`);
  const num=String(settings.whatsappNumber||"923174262273").replace(/[^0-9]/g,"");
  return `https://wa.me/${num}?text=${encodeURIComponent(lines.join("\n"))}`;}
 function sendWhatsApp(f:FormData){const url=waUrl(f);
  window.open(url,"_blank");
  try{localStorage.removeItem("pf_promo");}catch{}
  setDone({wa:true,total:grand,url});clear();}
 function orderOnWhatsApp(){const form=formRef.current;if(!form)return;
  if(!form.reportValidity())return; sendWhatsApp(new FormData(form));}
 async function submit(e:any){e.preventDefault();setErr("");setWaFallback("");const f=new FormData(e.target);
  if(isPreview||window.location.hostname.endsWith("github.io")){sendWhatsApp(f);return;}
  setBusy(true);
  try{
   const res=await fetch("/api/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({
    customerName:f.get("name"),phone:f.get("phone"),address:f.get("address"),city:f.get("city"),note:f.get("note")||undefined,
    promoCode:(promoCode||typedPromo())||undefined,
    items:items.map(i=>({slug:i.slug,variantLabel:i.variantLabel,qty:i.qty}))})});
   const data=await res.json().catch(()=>({}));setBusy(false);
   if(!res.ok){
    // No order server (static hosting) or server error: offer WhatsApp instead of a dead end.
    if(res.status===404||res.status===405||res.status>=500){setWaFallback(waUrl(f));setErr("Online ordering is not available right now — please send your order on WhatsApp instead.");return;}
    setErr(data.error||"Your order could not be placed. Please check your details and try again.");return;}
   try{localStorage.removeItem("pf_promo");}catch{}
   setDone(data);clear();
  }catch{setBusy(false);setWaFallback(waUrl(f));setErr("Online ordering is not available right now — please send your order on WhatsApp instead.");}}
 if(done?.wa)return <div className="max-w-2xl mx-auto px-4 pt-16 pb-28 text-center"><p className="text-5xl">💬</p>
  <h1 className="font-serif text-4xl font-bold text-[#14532d] mt-4">Almost done — send your order on WhatsApp</h1>
  <p className="text-[#2d5a3d] mt-3">Your order (total <b>{rs(done.total)}</b> Cash on Delivery) has opened in WhatsApp with all details filled in. Just press <b>Send</b> there to confirm your order.</p>
  <p className="text-sm text-[#52796f] mt-2">If WhatsApp did not open, tap the button below. We will confirm your order by call/WhatsApp.</p>
  <a href={done.url} target="_blank" className="ah-btn inline-flex items-center gap-2 mt-6 bg-[#1faa55] hover:bg-[#178a44] text-white font-bold px-7 py-3.5 rounded-full"><MessageCircle/> Open WhatsApp &amp; Send Order</a>
  <div><Link href="/shop" className="inline-block mt-5 font-bold text-[#14532d] underline">Continue Shopping</Link></div></div>;
 if(done)return <div className="max-w-2xl mx-auto px-4 pt-16 pb-28 text-center"><p className="text-5xl">✅</p>
  <h1 className="font-serif text-4xl font-bold text-[#14532d] mt-4">Order received!</h1>
  <p className="text-[#2d5a3d] mt-3">Your order number is <b className="text-[#14532d]">{done.id}</b> — total <b>{rs(done.total)}</b> Cash on Delivery.</p>
  {done.discount>0&&<p className="text-sm text-green-800 mt-1">You saved {rs(done.discount)} with promo {done.promoCode} ✓</p>}
  <p className="text-sm text-[#52796f] mt-2">We will confirm your order soon by call/WhatsApp. Please keep your order number safe.</p>
  <Link href="/track-order" className="ah-btn inline-block mt-6 bg-[#a87b12] text-white font-bold px-7 py-3.5 rounded-full">Track Your Order</Link></div>;
 if(items.length===0)return <div className="max-w-3xl mx-auto px-4 pt-16 text-center"><h1 className="font-serif text-3xl font-bold text-[#14532d]">Your cart is empty</h1><Link href="/shop" className="ah-btn inline-block mt-6 bg-[#a87b12] text-white font-bold px-7 py-3.5 rounded-full">Shop Now</Link></div>;
 const inp="w-full border border-[#c9bd8f] rounded-2xl px-4 py-3 bg-white";
 return <div className="max-w-3xl mx-auto px-4 pt-10 pb-28"><h1 className="font-serif text-4xl font-bold text-[#14532d]">Checkout — Cash on Delivery</h1>
 <p className="text-[#52796f] mt-2">No email needed. Just your name, number and address — pay when your parcel arrives.</p>
 {!settings.codEnabled&&<p className="mt-4 bg-amber-50 border border-amber-200 text-amber-900 rounded-2xl px-4 py-3 font-semibold">
  Cash on Delivery is currently unavailable. To order, message us on WhatsApp: <a className="underline" target="_blank" href={`https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent("Hello! I would like to place an order.")}`}>{settings.whatsappNumber}</a></p>}
 <form ref={formRef} onSubmit={submit} className="bg-white border border-[#ddd6b8] rounded-3xl p-4 sm:p-6 mt-6 grid grid-cols-[minmax(0,1fr)] gap-4">
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">Full Name<input name="name" required autoComplete="name" className={inp} placeholder="e.g. Muhammad Ahmed"/></label>
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">Mobile / WhatsApp Number<input name="phone" required pattern="[0-9+\- ]{10,15}" inputMode="tel" autoComplete="tel" title="Enter a valid mobile number, e.g. 0317-4262273" className={inp} placeholder="03XX-XXXXXXX"/></label>
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">Complete Address<textarea name="address" required rows={2} autoComplete="street-address" className={inp} placeholder="House, street, area, nearest landmark"/></label>
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">City<input name="city" required autoComplete="address-level2" className={inp} placeholder="e.g. Lahore"/></label>
  <label className="grid gap-1 min-w-0 font-semibold text-[#14532d]">Note (optional)<input name="note" className={inp} placeholder="Anything special?"/></label>
  <div className="border-t border-[#f0e2c8] pt-4">{items.map((i,idx)=><p key={idx} className="flex justify-between gap-3 text-sm py-0.5"><span className="min-w-0">{i.name} ({i.variantLabel}) × {i.qty}</span><span>{rs(i.price*i.qty)}</span></p>)}
  <p className="flex justify-between text-sm py-0.5"><span>Subtotal</span><span>{rs(total)}</span></p>
  <PromoField subtotal={total} onDiscount={(d,c)=>{setDiscount(d);setPromoCode(c);}}/>
  {discount>0&&<p className="flex justify-between text-sm py-0.5 mt-3 text-green-800"><span>Promo discount ({promoCode})</span><span>− {rs(discount)}</span></p>}
  <p className="flex justify-between text-sm py-0.5"><span>Delivery</span>{delivery>0?<span>{rs(delivery)}</span>:<b className="text-green-800">FREE</b>}</p>
  <p className="flex justify-between font-bold text-lg pt-2"><span>Total (COD)</span><span className="text-[#14532d]">{rs(grand)}</span></p></div>
  {err&&<p className="text-red-700 font-semibold" role="alert">{err}</p>}
  {waFallback&&<a href={waFallback} target="_blank" className="ah-btn flex justify-center items-center gap-2 bg-[#1faa55] hover:bg-[#178a44] text-white font-bold py-4 rounded-full"><MessageCircle/> Send Order on WhatsApp</a>}
  <button disabled={busy||!settings.codEnabled} className="ah-btn bg-[#a87b12] hover:bg-[#8a6508] disabled:opacity-60 text-white font-bold py-4 rounded-full">{busy?"Placing your order…":!settings.codEnabled?"COD Currently Unavailable":isPreview?"Confirm Order on WhatsApp":"Confirm Order"}</button>
  {settings.codEnabled&&!isPreview&&<button type="button" onClick={orderOnWhatsApp} className="ah-btn flex justify-center items-center gap-2 bg-[#1faa55] hover:bg-[#178a44] text-white font-bold py-4 rounded-full"><MessageCircle/> Order on WhatsApp</button>}
  {isPreview&&<p className="text-sm text-center text-[#52796f]">Your order will open in WhatsApp with all details filled in — just press Send there. Pay cash when your parcel arrives.</p>}
 </form></div>;}
