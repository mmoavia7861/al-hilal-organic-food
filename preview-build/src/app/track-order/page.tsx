"use client"; import {useEffect,useState} from "react"; import {rs} from "@/components/ui";
import {findLocalOrder} from "@/lib/local-order";
import {PackageSearch,CheckCircle2,Circle,XCircle,MapPin} from "lucide-react";
const STEPS=["Pending","Confirmed","Dispatched","Delivered"];
const STEP_NOTE:any={Pending:"Order received — we will confirm it soon by call/WhatsApp.",Confirmed:"Order confirmed — your parcel is being packed.",Dispatched:"Parcel dispatched — it is on its way to you.",Delivered:"Parcel delivered. Thank you for ordering from PashaFood.pk!"};
function maskAddress(a?:string){if(!a)return "";const parts=a.split(",").map(x=>x.trim()).filter(Boolean);
 if(parts.length>1)return parts[parts.length-1]+" · •••";return a.length>10?a.slice(0,6)+"•••":a;}
export default function Track(){const [res,setRes]=useState<any>(null);const [err,setErr]=useState("");const [busy,setBusy]=useState(false);const [prefill,setPrefill]=useState("");
 useEffect(()=>{try{const q=new URLSearchParams(window.location.search).get("id");if(q)setPrefill(q.toUpperCase());}catch{}},[]);
 async function submit(e:any){e.preventDefault();setErr("");setRes(null);setBusy(true);const f=new FormData(e.target);
  const id=String(f.get("id")||"").trim().toUpperCase(),phone=String(f.get("phone")||"");
  const local=findLocalOrder(id,phone);
  if(local){setBusy(false);setRes({id:local.id,status:local.status,customerName:local.customerName,city:local.city,address:local.address,
   createdAt:local.date,total:local.total,discount:local.discount,promoCode:local.promoCode,
   deliveryCharge:local.delivery,payment:local.payment,
   items:(local.itemsList||[]).map((i:any)=>({productName:i.name,variantLabel:i.variantLabel,qty:i.qty,unitPrice:i.price}))});return;}
  try{
   const r=await fetch("/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,phone})});
   const d=await r.json().catch(()=>({}));setBusy(false);
   if(!r.ok){setErr("Tracking ID or phone number is incorrect. Please check both and try again — the phone number must be the same one used for the order.");return;}
   setRes({...d,payment:"Cash on Delivery (COD)"});
  }catch{setBusy(false);setErr("Tracking ID or phone number is incorrect, or this order was placed on another device. Please check both and try again, or message us on WhatsApp with your Tracking ID.");}}
 const inp="w-full border border-[#c9bd8f] rounded-2xl px-4 py-3 bg-white uppercase placeholder:normal-case";
 const stepIdx=res?STEPS.indexOf(res.status):-1;const cancelled=res?.status==="Cancelled";
 return <div className="max-w-2xl mx-auto px-4 pt-10 pb-28"><h1 className="font-serif text-4xl font-bold text-[#14532d] flex items-center gap-3"><PackageSearch className="text-[#a87b12]" size={36}/> Track Your Order</h1>
 <p className="text-[#52796f] mt-2">Enter your <b>Tracking ID</b> (shown after ordering, e.g. PF-XXXXXX) and the same phone number you used for the order.</p>
 <form onSubmit={submit} className="bg-white border border-[#ddd6b8] rounded-3xl p-6 mt-6 grid gap-4">
  <label className="grid gap-1 font-semibold text-[#14532d]">Tracking ID<input name="id" required defaultValue={prefill} key={prefill} autoCapitalize="characters" className={inp} placeholder="PF-XXXXXX"/></label>
  <label className="grid gap-1 font-semibold text-[#14532d]">Phone Number<input name="phone" required inputMode="tel" className="w-full border border-[#c9bd8f] rounded-2xl px-4 py-3 bg-white" placeholder="03XX-XXXXXXX"/></label>
  {err&&<p className="bg-red-50 border border-red-200 text-red-800 font-semibold rounded-2xl px-4 py-3" role="alert">{err}</p>}
  <button disabled={busy} className="ah-btn bg-[#a87b12] hover:bg-[#8a6508] disabled:opacity-60 text-white font-bold py-3.5 rounded-full">{busy?"Checking…":"Track Order"}</button></form>
 {res&&<div className="bg-white border border-[#ddd6b8] rounded-3xl p-6 mt-6">
  <p className="flex flex-wrap gap-2 justify-between items-center"><span><span className="block text-xs font-bold tracking-[.2em] text-[#8a6d1d]">TRACKING ID</span><b className="font-mono text-2xl text-[#14532d]">{res.id}</b></span><span className={`font-bold px-3 py-1 rounded-full text-sm ${cancelled?"bg-red-100 text-red-900":"bg-amber-100 text-amber-900"}`}>{res.status}</span></p>
  {cancelled?<p className="flex items-center gap-2 mt-5 bg-red-50 border border-red-200 text-red-900 font-semibold rounded-2xl px-4 py-3"><XCircle/> This order has been cancelled. If this is a mistake, please message us on WhatsApp.</p>
  :<div className="mt-6"><div className="grid grid-cols-4">
   {STEPS.map((s,i)=><div key={s} className="relative text-center px-0.5">
    {i>0&&<span className={`absolute top-[13px] right-1/2 w-full h-1 rounded ${i<=stepIdx?"bg-green-700":"bg-[#e7dfc2]"}`}/>}
    <span className={`relative z-10 mx-auto grid place-items-center w-7 h-7 rounded-full ${i<=stepIdx?"bg-green-700 text-white":"bg-[#f3ecd2] text-[#b3a678]"}`}>{i<stepIdx||res.status==="Delivered"&&i===stepIdx?<CheckCircle2 size={18}/>:<Circle size={14}/>}</span>
    <span className={`block text-[11px] sm:text-xs font-bold mt-1.5 ${i<=stepIdx?"text-green-900":"text-[#9a8c5f]"}`}>{s}</span></div>)}
   </div><p className="text-center text-sm font-semibold text-[#2d5a3d] mt-3">{STEP_NOTE[res.status]||""}</p></div>}
  <div className="mt-5 border-t border-[#f0e2c8] pt-3">
  {(res.items||[]).map((i:any,idx:number)=><p key={idx} className="flex justify-between gap-3 text-sm py-1"><span>{i.productName} ({i.variantLabel}) × {i.qty}</span><span>{rs(i.unitPrice*i.qty)}</span></p>)}
  {res.discount>0&&<p className="flex justify-between text-sm py-1 text-green-800"><span>Promo discount{res.promoCode?` (${res.promoCode})`:""}</span><span>− {rs(res.discount)}</span></p>}
  <p className="flex justify-between text-sm py-1"><span>Delivery</span><span>{res.deliveryCharge>0?rs(res.deliveryCharge):"FREE"}</span></p>
  <p className="flex justify-between text-sm py-1"><span>Payment</span><b className="text-green-800">{res.payment||"Cash on Delivery (COD)"}</b></p>
  <p className="flex justify-between font-bold pt-2 border-t border-[#f0e2c8]"><span>Total to pay on delivery (COD)</span><span>{rs(res.total)}</span></p></div>
  <p className="text-sm text-[#52796f] mt-3 flex items-start gap-1.5"><MapPin size={16} className="shrink-0 mt-0.5"/> <span>{res.customerName} · {res.city}{res.address?` · ${maskAddress(res.address)}`:""}<br/>{res.createdAt?new Date(res.createdAt).toLocaleString("en-PK"):""}</span></p></div>}
 </div>;}
