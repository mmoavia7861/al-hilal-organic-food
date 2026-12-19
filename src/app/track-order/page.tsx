"use client"; import {useState} from "react"; import {rs} from "@/components/ui";
export default function Track(){const [res,setRes]=useState<any>(null);const [err,setErr]=useState("");
 async function submit(e:any){e.preventDefault();setErr("");setRes(null);const f=new FormData(e.target);
  const r=await fetch("/api/track",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:f.get("id"),phone:f.get("phone")})});
  const d=await r.json(); if(!r.ok){setErr(d.error||"Order nahi mila.");return;} setRes(d);}
 const inp="w-full border border-[#d9c39a] rounded-2xl px-4 py-3 bg-white";
 return <div className="max-w-2xl mx-auto px-4 pt-10"><h1 className="font-serif text-4xl font-bold text-[#4a2c14]">Order Track Karein</h1>
 <p className="text-[#7a5c38] mt-2">Order number aur wahi phone number likhein jo order par diya tha.</p>
 <form onSubmit={submit} className="bg-white border border-[#ecdcc0] rounded-3xl p-6 mt-6 grid gap-4">
  <label className="grid gap-1 font-semibold text-[#4a2c14]">Order Number<input name="id" required className={inp} placeholder="AH-XXXXXX"/></label>
  <label className="grid gap-1 font-semibold text-[#4a2c14]">Phone Number<input name="phone" required className={inp} placeholder="03XX-XXXXXXX"/></label>
  {err&&<p className="text-red-700 font-semibold">{err}</p>}
  <button className="ah-btn bg-[#b97a1e] text-white font-bold py-3.5 rounded-full">Track Karein</button></form>
 {res&&<div className="bg-white border border-[#ecdcc0] rounded-3xl p-6 mt-6">
  <p className="flex justify-between"><b className="text-[#4a2c14]">{res.id}</b><span className="bg-amber-100 text-amber-900 font-bold px-3 py-1 rounded-full text-sm">{res.status}</span></p>
  {res.items.map((i:any,idx:number)=><p key={idx} className="flex justify-between text-sm py-1"><span>{i.productName} ({i.variantLabel}) × {i.qty}</span><span>{rs(i.unitPrice*i.qty)}</span></p>)}
  <p className="flex justify-between font-bold pt-2 border-t border-[#f0e2c8]"><span>Total (COD)</span><span>{rs(res.total)}</span></p>
  <p className="text-sm text-[#7a5c38] mt-2">{res.customerName} · {res.city} · {res.createdAt}</p></div>}
 </div>;}
