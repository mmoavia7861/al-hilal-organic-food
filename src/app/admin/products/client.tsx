"use client"; import {useState} from "react"; import {useRouter} from "next/navigation";
const inp="w-full border border-[#c9bd8f] rounded-xl px-3 py-2 bg-white text-sm";
export default function ProductsClient({initial}:{initial:any[]}){const router=useRouter();
 const [list,setList]=useState(initial);const [msg,setMsg]=useState("");
 async function save(p:any){const r=await fetch("/api/admin/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});
  const d=await r.json(); setMsg(r.ok?`Saved: ${p.name} ✓`:(d.error||"Save failed")); if(r.ok)router.refresh();}
 async function del(p:any){if(!confirm(`Delete ${p.name}?`))return;await fetch("/api/admin/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deleteId:p.id})});
  setList(list.filter(x=>x.id!==p.id));}
 const blank={id:0,slug:"",name:"",urduName:"",category:"Honey",shortDesc:"",description:"",image:"/images/pure-honey.jpg",variants:[{label:"500g",price:0},{label:"1 kg",price:0}],active:1};
 return <div>{msg&&<p className="mb-4 font-semibold text-green-800">{msg}</p>}
 <div className="grid gap-4">{[...list,blank].map((p,idx)=><ProductForm key={p.id||"new"} p={p} isNew={!p.id} onSave={save} onDelete={p.id?()=>del(p):undefined}/>)}</div></div>;}
function ProductForm({p,isNew,onSave,onDelete}:any){const [f,setF]=useState(JSON.parse(JSON.stringify(p)));
 const set=(k:string,v:any)=>setF({...f,[k]:v});
 return <form onSubmit={e=>{e.preventDefault();onSave(f);}} className="bg-white border border-[#ddd6b8] rounded-3xl p-5 grid gap-3">
 <h3 className="font-bold text-[#14532d]">{isNew?"＋ Add New Product":p.name}</h3>
 <div className="grid sm:grid-cols-3 gap-3">
  <label className="text-xs font-semibold">Name<input className={inp} value={f.name} onChange={e=>set("name",e.target.value)} required/></label>
  <label className="text-xs font-semibold">Urdu Name<input className={inp} value={f.urduName} onChange={e=>set("urduName",e.target.value)}/></label>
  <label className="text-xs font-semibold">Category<input className={inp} value={f.category} onChange={e=>set("category",e.target.value)}/></label>
  <label className="text-xs font-semibold sm:col-span-2">Short Description<input className={inp} value={f.shortDesc} onChange={e=>set("shortDesc",e.target.value)}/></label>
  <label className="text-xs font-semibold">Image Path<input className={inp} value={f.image} onChange={e=>set("image",e.target.value)}/></label>
 </div>
 <label className="text-xs font-semibold">Description<textarea className={inp} rows={2} value={f.description} onChange={e=>set("description",e.target.value)}/></label>
 <div className="grid sm:grid-cols-2 gap-3">{f.variants.map((v:any,i:number)=><div key={i} className="flex gap-2">
  <input aria-label="Size" className={inp} value={v.label} onChange={e=>{const vs=[...f.variants];vs[i]={...vs[i],label:e.target.value};set("variants",vs);}}/>
  <input aria-label="Price Rs" type="number" className={inp} value={v.price} onChange={e=>{const vs=[...f.variants];vs[i]={...vs[i],price:Number(e.target.value)};set("variants",vs);}}/>
 </div>)}</div>
 <div className="flex flex-wrap gap-3 items-center">
  <label className="text-sm font-semibold flex gap-2 items-center"><input type="checkbox" checked={!!f.active} onChange={e=>set("active",e.target.checked?1:0)}/> Active (visible in shop)</label>
  <button className="bg-[#a87b12] text-white font-bold px-6 py-2.5 rounded-full">{isNew?"Add Product":"Save Changes"}</button>
  {onDelete&&<button type="button" onClick={onDelete} className="text-red-700 font-semibold">Delete</button>}
 </div></form>;}
