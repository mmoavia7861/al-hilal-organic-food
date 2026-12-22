"use client"; import {useState} from "react";
const rs=(n:number)=>"Rs "+n.toLocaleString("en-PK");
export default function OrdersClient({initial}:{initial:any[]}){const [orders,setOrders]=useState(initial);
 async function setStatus(id:string,status:string){await fetch("/api/admin/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,status})});
  setOrders(orders.map(o=>o.id===id?{...o,status}:o));}
 if(orders.length===0)return <p className="text-[#52796f]">No orders yet. New COD orders will appear here.</p>;
 return <div className="grid gap-4">{orders.map(o=><article key={o.id} className="bg-white border border-[#ddd6b8] rounded-3xl p-5">
  <div className="flex flex-wrap gap-3 justify-between"><span><b className="text-[#14532d]">{o.id}</b> <span className="text-sm text-[#52796f]">{o.createdAt}</span></span>
  <select aria-label="Order status" value={o.status} onChange={e=>setStatus(o.id,e.target.value)} className="border border-[#c9bd8f] rounded-full px-3 py-1.5 font-semibold bg-amber-50">
  {["Pending","Confirmed","Dispatched","Delivered","Cancelled"].map(s=><option key={s}>{s}</option>)}</select></div>
  <p className="mt-2 text-sm"><b>{o.customerName}</b> · {o.phone}<br/>{o.address}, {o.city}{o.note?` · Note: ${o.note}`:""}</p>
  <div className="mt-3 border-t border-[#f0e2c8] pt-2">{o.items.map((i:any,idx:number)=><p key={idx} className="flex justify-between text-sm py-0.5"><span>{i.productName} ({i.variantLabel}) × {i.qty}</span><span>{rs(i.unitPrice*i.qty)}</span></p>)}
  <p className="flex justify-between font-bold pt-1"><span>Total (COD, free delivery)</span><span>{rs(o.total)}</span></p></div>
  <a className="inline-block mt-3 text-sm font-bold text-green-800 underline" target="_blank" href={`https://wa.me/${o.phone.replace(/[^0-9]/g,"").replace(/^0/,"92")}?text=${encodeURIComponent("Assalam o Alaikum "+o.customerName+", aap ka PashaFood order "+o.id+" confirm hai. Total "+rs(o.total)+" COD.")}`}>WhatsApp Customer</a>
 </article>)}</div>;}
