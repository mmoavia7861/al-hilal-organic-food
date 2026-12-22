"use client"; import {useState} from "react"; import {useRouter} from "next/navigation";
import {adminInp as inp} from "@/components/admin";
const rs=(n:number)=>"Rs "+n.toLocaleString("en-PK");
export default function PeopleClient({customers,orderCustomers,admins}:any){const router=useRouter();
 const [msg,setMsg]=useState("");const [list,setList]=useState(customers);
 async function post(body:any,okMsg:string){const r=await fetch("/api/admin/people",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
  const d=await r.json().catch(()=>({}));setMsg(r.ok?okMsg:(d.error||"Failed"));if(r.ok)router.refresh();return r.ok;}
 const blank={id:0,name:"",phone:"",city:"",address:"",note:"",blocked:0};
 return <div className="grid gap-10">{msg&&<p className="font-semibold text-green-800" role="status">{msg}</p>}
 <section><h2 className="font-serif text-2xl font-bold text-[#14532d]">Customers from Orders</h2>
  {orderCustomers.length===0?<p className="text-[#52796f] mt-3">No orders yet, so no order customers yet.</p>:
  <div className="overflow-x-auto mt-4 bg-white border border-[#ddd6b8] rounded-3xl"><table className="w-full text-sm min-w-[760px]">
   <thead><tr className="text-left text-[#52796f] border-b border-[#efe9d2]">{["Name","Phone","City","Address","Orders","Total Spent","Last Order"].map(h=><th key={h} className="px-4 py-3">{h}</th>)}</tr></thead>
   <tbody>{orderCustomers.map((c:any,i:number)=><tr key={i} className="border-b border-[#f7f3e2] last:border-0">
    <td className="px-4 py-3 font-semibold text-[#14532d]">{c.name}</td><td className="px-4 py-3">{c.phone}</td><td className="px-4 py-3">{c.city}</td>
    <td className="px-4 py-3">{c.address}</td><td className="px-4 py-3">{c.orders}</td><td className="px-4 py-3 font-semibold">{rs(c.totalSpent)}</td><td className="px-4 py-3">{c.lastOrder}</td></tr>)}</tbody>
  </table></div>}</section>
 <section><h2 className="font-serif text-2xl font-bold text-[#14532d]">Saved Customers</h2>
  <p className="text-sm text-[#52796f] mt-1">Manual records (e.g. wholesale buyers). A <b>blocked</b> phone number cannot place an order on the website.</p>
  <div className="grid gap-4 mt-4">{[...list,blank].map((c:any)=><CustomerForm key={c.id||"new"} c={c} isNew={!c.id}
   onSave={async(f:any)=>{if(await post(f,`Saved: ${f.name} ✓`)&&!f.id)router.refresh();}}
   onDelete={c.id?async()=>{if(confirm(`Delete ${c.name}?`)&&await post({deleteCustomerId:c.id},"Customer deleted"))setList(list.filter((x:any)=>x.id!==c.id));}:undefined}/>)}</div></section>
 <section><h2 className="font-serif text-2xl font-bold text-[#14532d]">Admin Users</h2>
  <p className="text-sm text-[#52796f] mt-1">This shop uses a single admin password (set on first run). There are no separate usernames — anyone with the password is the admin. Extra admin records can be deleted, but the last one is protected.</p>
  <div className="grid gap-3 mt-4">{admins.map((a:any)=><div key={a.id} className="bg-white border border-[#ddd6b8] rounded-2xl p-4 flex flex-wrap gap-3 items-center justify-between">
   <span><b className="text-[#14532d]">Admin #{a.id}</b> <span className="text-sm text-[#52796f]">created {a.createdAt}</span></span>
   <button disabled={admins.length<=1} onClick={async()=>{if(confirm(`Delete admin #${a.id}?`))await post({deleteAdminId:a.id},"Admin deleted");}}
    className="text-red-700 font-semibold disabled:opacity-40">{admins.length<=1?"Only admin (protected)":"Delete"}</button></div>)}</div></section>
 </div>;}
function CustomerForm({c,isNew,onSave,onDelete}:any){const [f,setF]=useState({...c});
 const set=(k:string,v:any)=>setF({...f,[k]:v});
 return <form onSubmit={e=>{e.preventDefault();onSave(f);}} className="bg-white border border-[#ddd6b8] rounded-3xl p-5 grid gap-3">
  <h3 className="font-bold text-[#14532d] flex gap-2 items-center">{isNew?"＋ Add Customer":c.name}
   {!!f.blocked&&<span className="text-xs px-2.5 py-1 rounded-full bg-red-50 text-red-800">Blocked</span>}</h3>
  <div className="grid sm:grid-cols-3 gap-3">
   <label className="text-xs font-semibold">Name<input className={inp} value={f.name} onChange={e=>set("name",e.target.value)} required/></label>
   <label className="text-xs font-semibold">Phone<input className={inp} value={f.phone} onChange={e=>set("phone",e.target.value)} required/></label>
   <label className="text-xs font-semibold">City<input className={inp} value={f.city} onChange={e=>set("city",e.target.value)}/></label>
   <label className="text-xs font-semibold sm:col-span-2">Address<input className={inp} value={f.address} onChange={e=>set("address",e.target.value)}/></label>
   <label className="text-xs font-semibold">Note<input className={inp} value={f.note} onChange={e=>set("note",e.target.value)}/></label>
  </div>
  <div className="flex flex-wrap gap-3 items-center">
   <label className="text-sm font-semibold flex gap-2 items-center"><input type="checkbox" checked={!!f.blocked} onChange={e=>set("blocked",e.target.checked?1:0)}/> Blocked (cannot order)</label>
   <button className="bg-[#a87b12] text-white font-bold px-6 py-2.5 rounded-full">{isNew?"Add Customer":"Save Changes"}</button>
   {onDelete&&<button type="button" onClick={onDelete} className="text-red-700 font-semibold">Delete</button>}
  </div></form>;}
