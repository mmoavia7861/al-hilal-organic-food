"use client"; import {useState} from "react";
export default function SettingsClient({initial}:{initial:any}){const [msg,setMsg]=useState("");
 async function submit(e:any){e.preventDefault();const f=new FormData(e.target);
  const body={announcement:f.get("announcement"),deliveryNote:f.get("deliveryNote"),googleReviewsUrl:f.get("googleReviewsUrl"),
   whatsappNumber:f.get("whatsappNumber"),deliveryCharge:Number(f.get("deliveryCharge")||0),
   freeDeliveryThreshold:Number(f.get("freeDeliveryThreshold")||0),codEnabled:f.get("codEnabled")?"1":"0"};
  const r=await fetch("/api/admin/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({})); setMsg(r.ok?"Settings saved ✓":(d.error||"Save failed"));}
 const inp="w-full border border-[#c9bd8f] rounded-2xl px-4 py-3 bg-white";
 return <form onSubmit={submit} className="bg-white border border-[#ddd6b8] rounded-3xl p-6 grid gap-4 max-w-2xl">
 <label className="grid gap-1 font-semibold text-[#14532d]">WhatsApp Number (international, digits only)
  <input name="whatsappNumber" defaultValue={initial.whatsappNumber} className={inp} placeholder="923174262273"/>
  <span className="text-sm font-normal text-[#52796f]">Used by the WhatsApp support widget. Default: 923174262273.</span></label>
 <label className="grid gap-1 font-semibold text-[#14532d]">Google Reviews Link
  <input name="googleReviewsUrl" type="url" placeholder="https://g.page/r/... or your Google profile link" defaultValue={initial.googleReviewsUrl} className={inp}/>
  <span className="text-sm font-normal text-[#52796f]">Until you add it, the Google Reviews button opens a Google search for PashaFood.pk Lahore.</span></label>
 <div className="grid sm:grid-cols-2 gap-4">
  <label className="grid gap-1 font-semibold text-[#14532d]">Delivery Charge (Rs)
   <input name="deliveryCharge" type="number" min={0} defaultValue={initial.deliveryCharge} className={inp}/>
   <span className="text-sm font-normal text-[#52796f]">0 = free delivery (current offer).</span></label>
  <label className="grid gap-1 font-semibold text-[#14532d]">Free Delivery Above (Rs)
   <input name="freeDeliveryThreshold" type="number" min={0} defaultValue={initial.freeDeliveryThreshold} className={inp}/>
   <span className="text-sm font-normal text-[#52796f]">0 = no threshold. Applies to the order subtotal.</span></label>
 </div>
 <label className="flex gap-3 items-center font-semibold text-[#14532d]">
  <input name="codEnabled" type="checkbox" defaultChecked={initial.codEnabled} className="w-5 h-5"/> Cash on Delivery (COD) enabled
  <span className="text-sm font-normal text-[#52796f]">If off, checkout is blocked and customers are asked to WhatsApp instead.</span></label>
 <label className="grid gap-1 font-semibold text-[#14532d]">Announcement Bar Text<input name="announcement" defaultValue={initial.announcement} className={inp}/></label>
 <label className="grid gap-1 font-semibold text-[#14532d]">Delivery Note<input name="deliveryNote" defaultValue={initial.deliveryNote} className={inp}/></label>
 <p className="text-sm text-[#52796f]">Brand and address are fixed in code (src/lib/site.ts) for safety. Prices and products are edited in Products. Promo codes are managed in Promo Codes — none is created automatically.</p>
 {msg&&<p className="font-semibold text-green-800" role="status">{msg}</p>}
 <button className="bg-[#a87b12] text-white font-bold py-3.5 rounded-full">Save Settings</button></form>;}
