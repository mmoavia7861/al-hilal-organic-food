"use client"; import {useMemo,useState} from "react";
const rs=(n:number)=>"Rs "+n.toLocaleString("en-PK");
export default function OrdersClient({initial}:{initial:any[]}){const [orders,setOrders]=useState(initial);
 const [q,setQ]=useState("");const [status,setStatus]=useState("All");
 async function setOrderStatus(id:string,s:string){await fetch("/api/admin/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,status:s})});
  setOrders(orders.map(o=>o.id===id?{...o,status:s}:o));}
 async function deleteOrder(id:string){if(!confirm("Delete order "+id+"?"))return;
  await fetch("/api/admin/orders",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,action:"delete"})});
  setOrders(orders.filter(o=>o.id!==id));}
 const shown=useMemo(()=>orders.filter(o=>(status==="All"||o.status===status)&&
  (o.id+" "+o.customerName+" "+o.phone+" "+o.city).toLowerCase().includes(q.toLowerCase())),[orders,q,status]);
 if(orders.length===0)return <p className="text-[#52796f]">No orders yet. New COD orders will appear here.</p>;
 return <div>
 <div className="flex flex-wrap gap-2 mb-4">
  <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search order id, name, phone, city…" aria-label="Search orders"
   className="flex-1 min-w-[220px] border border-[#c9bd8f] rounded-full px-4 py-2.5 bg-white"/>
  <select value={status} onChange={e=>setStatus(e.target.value)} aria-label="Filter by status" className="border border-[#c9bd8f] rounded-full px-4 py-2.5 bg-white font-semibold">
   {["All","Pending","Confirmed","Dispatched","Delivered","Cancelled"].map(s=><option key={s}>{s}</option>)}</select>
 </div>
 {shown.length===0&&<p className="text-[#52796f]">No orders match this search/filter.</p>}
 <div className="grid gap-4">{shown.map(o=><article key={o.id} className="bg-white border border-[#ddd6b8] rounded-3xl p-5">
  <div className="flex flex-wrap gap-3 justify-between"><span><b className="text-[#14532d]">{o.id}</b> <span className="text-sm text-[#52796f]">{o.createdAt}</span></span>
  <select aria-label="Order status" value={o.status} onChange={e=>setOrderStatus(o.id,e.target.value)} className="border border-[#c9bd8f] rounded-full px-3 py-1.5 font-semibold bg-amber-50">
  {["Pending","Confirmed","Dispatched","Delivered","Cancelled"].map(s=><option key={s}>{s}</option>)}</select></div>
  <p className="mt-2 text-sm"><b>{o.customerName}</b> · {o.phone}<br/>{o.address}, {o.city}{o.note?` · Note: ${o.note}`:""}</p>
  <div className="mt-3 border-t border-[#f0e2c8] pt-2">{o.items.map((i:any,idx:number)=><p key={idx} className="flex justify-between text-sm py-0.5"><span>{i.productName} ({i.variantLabel}) × {i.qty}</span><span>{rs(i.unitPrice*i.qty)}</span></p>)}
  <p className="flex justify-between text-sm py-0.5"><span>Subtotal</span><span>{rs(o.subtotal||o.total)}</span></p>
  {o.discount>0&&<p className="flex justify-between text-sm py-0.5 text-green-800"><span>Promo discount{o.promoCode?` (${o.promoCode})`:""}</span><span>− {rs(o.discount)}</span></p>}
  <p className="flex justify-between text-sm py-0.5"><span>Delivery</span><span>{o.deliveryCharge>0?rs(o.deliveryCharge):"FREE"}</span></p>
  <p className="flex justify-between text-sm py-0.5"><span>Payment</span><b className="text-green-800">Cash on Delivery (COD)</b></p>
  <p className="flex justify-between font-bold pt-1"><span>Total to collect on delivery</span><span>{rs(o.total)}</span></p></div>
  <div className="flex flex-wrap gap-4 mt-3">
  <a className="text-sm font-bold text-green-800 underline" target="_blank" href={`https://wa.me/${o.phone.replace(/[^0-9]/g,"").replace(/^0/,"92")}?text=${encodeURIComponent("Assalam o Alaikum "+o.customerName+", aap ka PashaFood order "+o.id+" confirm hai. Total "+rs(o.total)+" COD.")}`}>WhatsApp Customer</a>
  <button onClick={()=>deleteOrder(o.id)} className="text-sm font-bold text-red-700 underline">Delete Order</button></div>
 </article>)}</div></div>;}
