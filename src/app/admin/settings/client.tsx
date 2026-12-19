"use client"; import {useState} from "react";
export default function SettingsClient({initial}:{initial:any}){const [msg,setMsg]=useState("");
 async function submit(e:any){e.preventDefault();const f=new FormData(e.target);
  const r=await fetch("/api/admin/settings",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({announcement:f.get("announcement"),deliveryNote:f.get("deliveryNote"),googleReviewsUrl:f.get("googleReviewsUrl")})});
  setMsg(r.ok?"Settings saved ✓":"Save failed");}
 const inp="w-full border border-[#d9c39a] rounded-2xl px-4 py-3 bg-white";
 return <form onSubmit={submit} className="bg-white border border-[#ecdcc0] rounded-3xl p-6 grid gap-4 max-w-2xl">
 <label className="grid gap-1 font-semibold text-[#4a2c14]">Announcement Bar Text<input name="announcement" defaultValue={initial.announcement} className={inp}/></label>
 <label className="grid gap-1 font-semibold text-[#4a2c14]">Delivery Note<input name="deliveryNote" defaultValue={initial.deliveryNote} className={inp}/></label>
 <label className="grid gap-1 font-semibold text-[#4a2c14]">Google Reviews Link<input name="googleReviewsUrl" type="url" placeholder="https://g.page/r/... or your Google profile link" defaultValue={initial.googleReviewsUrl} className={inp}/><span className="text-sm font-normal text-[#7a5c38]">Paste your Google Business profile / review link here. Until you add it, the Google Reviews button opens a Google search for AL HILAL ORGANIC FOOD Jhang.</span></label>
 <p className="text-sm text-[#7a5c38]">Brand, phone and address are fixed in code (src/lib/site.ts) for safety. Prices and products are edited in Products. To change the admin password, delete the Admin row in the database and open /admin/setup again.</p>
 {msg&&<p className="font-semibold text-green-800">{msg}</p>}
 <button className="bg-[#b97a1e] text-white font-bold py-3.5 rounded-full">Save Settings</button></form>;}
