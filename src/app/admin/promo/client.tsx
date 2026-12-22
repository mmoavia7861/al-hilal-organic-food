"use client"; import {useState} from "react"; import {useRouter} from "next/navigation";
import {adminInp as inp} from "@/components/admin";
const toLocal=(iso:string|null)=>{if(!iso)return "";const d=new Date(iso);if(isNaN(d.getTime()))return "";
 const pad=(n:number)=>String(n).padStart(2,"0");return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;};
export default function PromoClient({initial}:{initial:any[]}){const router=useRouter();
 const [list,setList]=useState(initial);const [msg,setMsg]=useState("");
 async function save(p:any){const r=await fetch("/api/admin/promo",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});
  const d=await r.json().catch(()=>({}));setMsg(r.ok?`Saved: ${String(p.code).toUpperCase()} ✓`:(d.error||"Save failed"));if(r.ok)router.refresh();}
 async function del(p:any){if(!confirm(`Delete code ${p.code}?`))return;const r=await fetch("/api/admin/promo",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deleteId:p.id})});
  if(r.ok)setList(list.filter(x=>x.id!==p.id));}
 const blank={id:0,code:"",type:"percent",value:0,minOrder:0,expiry:"",usageLimit:0,usedCount:0,active:1};
 return <div>{msg&&<p className="mb-4 font-semibold text-green-800" role="status">{msg}</p>}
 <p className="text-sm text-[#52796f] mb-4">Create your own discount codes — none exists until you make one. Customers enter the code in cart/checkout; it is always re-checked on the server when the order is placed.</p>
 <div className="grid gap-4">{[...list,blank].map((p)=><PromoForm key={p.id||"new"} p={p} isNew={!p.id} onSave={save} onDelete={p.id?()=>del(p):undefined}/>)}</div></div>;}
function PromoForm({p,isNew,onSave,onDelete}:any){
 const [f,setF]=useState({...p,expiry:toLocal(p.expiry)});
 const set=(k:string,v:any)=>setF((prev:any)=>({...prev,[k]:v}));
 return <form onSubmit={e=>{e.preventDefault();onSave({...f,expiry:f.expiry?new Date(f.expiry).toISOString():null});}}
  className="bg-white border border-[#ddd6b8] rounded-3xl p-5 grid gap-3">
 <h3 className="font-bold text-[#14532d] flex flex-wrap gap-2 items-center">{isNew?"＋ New Promo Code":p.code}
  {!isNew&&<span className="text-xs px-2.5 py-1 rounded-full bg-[#f3ecd7] text-[#14532d]">Used {p.usedCount}{p.usageLimit?` / ${p.usageLimit}`:""} times</span>}
  {!isNew&&!f.active&&<span className="text-xs px-2.5 py-1 rounded-full bg-red-50 text-red-800">Inactive</span>}</h3>
 <div className="grid sm:grid-cols-3 gap-3">
  <label className="text-xs font-semibold">Code<input className={`${inp} uppercase`} value={f.code} required placeholder="e.g. WELCOME10" onChange={e=>set("code",e.target.value.toUpperCase())}/></label>
  <label className="text-xs font-semibold">Discount Type<select className={inp} value={f.type} onChange={e=>set("type",e.target.value)}>
   <option value="percent">Percent (%)</option><option value="fixed">Fixed amount (Rs)</option></select></label>
  <label className="text-xs font-semibold">Value {f.type==="percent"?"(%)":"(Rs)"}<input type="number" min={1} className={inp} value={f.value} onChange={e=>set("value",Number(e.target.value))}/></label>
  <label className="text-xs font-semibold">Minimum Order (Rs, 0 = none)<input type="number" min={0} className={inp} value={f.minOrder} onChange={e=>set("minOrder",Number(e.target.value))}/></label>
  <label className="text-xs font-semibold">Expiry (empty = no expiry)<input type="datetime-local" className={inp} value={f.expiry} onChange={e=>set("expiry",e.target.value)}/></label>
  <label className="text-xs font-semibold">Usage Limit (0 = unlimited)<input type="number" min={0} className={inp} value={f.usageLimit} onChange={e=>set("usageLimit",Number(e.target.value))}/></label>
 </div>
 <div className="flex flex-wrap gap-3 items-center">
  <label className="text-sm font-semibold flex gap-2 items-center"><input type="checkbox" checked={!!f.active} onChange={e=>set("active",e.target.checked?1:0)}/> Active</label>
  <button className="bg-[#a87b12] text-white font-bold px-6 py-2.5 rounded-full">{isNew?"Add Code":"Save Changes"}</button>
  {onDelete&&<button type="button" onClick={onDelete} className="text-red-700 font-semibold">Delete</button>}
 </div></form>;}
