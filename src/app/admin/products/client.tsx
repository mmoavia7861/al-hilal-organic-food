"use client"; import {useState} from "react"; import {useRouter} from "next/navigation";
import {ImageField,adminInp as inp} from "@/components/admin";
export default function ProductsClient({initial}:{initial:any[]}){const router=useRouter();
 const [list,setList]=useState(initial);const [msg,setMsg]=useState("");
 async function save(p:any){const r=await fetch("/api/admin/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});
  const d=await r.json().catch(()=>({})); setMsg(r.ok?`Saved: ${p.name} ✓`:(d.error||"Save failed")); if(r.ok)router.refresh();}
 async function del(p:any){if(!confirm(`Delete ${p.name}?`))return;const r=await fetch("/api/admin/products",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deleteId:p.id})});
  if(r.ok)setList(list.filter(x=>x.id!==p.id));}
 const blank={id:0,slug:"",name:"",urduName:"",category:"Honey",shortDesc:"",description:"",image:"/images/pure-honey.jpg",gallery:[],variants:[{label:"500g",price:0}],active:1,stock:100};
 return <div>{msg&&<p className="mb-4 font-semibold text-green-800" role="status">{msg}</p>}
 <p className="text-sm text-[#52796f] mb-4">Add, edit or delete products. Stock decreases automatically with each order; low stock (10 or less) is flagged in the shop and dashboard.</p>
 <div className="grid gap-4">{[...list,blank].map((p)=><ProductForm key={p.id||"new"} p={p} isNew={!p.id} onSave={save} onDelete={p.id?()=>del(p):undefined}/>)}</div></div>;}
function ProductForm({p,isNew,onSave,onDelete}:any){const [f,setF]=useState(JSON.parse(JSON.stringify(p)));
 const set=(k:string,v:any)=>setF((prev:any)=>({...prev,[k]:v}));
 const slugify=(t:string)=>t.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 return <form onSubmit={e=>{e.preventDefault();onSave(f);}} className="bg-white border border-[#ddd6b8] rounded-3xl p-5 grid gap-3">
 <h3 className="font-bold text-[#14532d] flex flex-wrap gap-2 items-center">{isNew?"＋ Add New Product":p.name}
  {!isNew&&<span className={`text-xs px-2.5 py-1 rounded-full ${f.stock<=10?"bg-amber-100 text-amber-900":"bg-green-50 text-green-900"}`}>Stock: {f.stock}</span>}
  {!isNew&&!f.active&&<span className="text-xs px-2.5 py-1 rounded-full bg-red-50 text-red-800">Hidden</span>}</h3>
 <div className="grid sm:grid-cols-3 gap-3">
  <label className="text-xs font-semibold">Name<input className={inp} value={f.name} onChange={e=>{set("name",e.target.value);if(isNew&&!f.slugTouched)set("slug",slugify(e.target.value));}} required/></label>
  <label className="text-xs font-semibold">Slug (URL)<input className={inp} value={f.slug} onChange={e=>setF((prev:any)=>({...prev,slug:e.target.value,slugTouched:true}))} placeholder="small-bee-honey" required/></label>
  <label className="text-xs font-semibold">Urdu Name<input className={inp} value={f.urduName} onChange={e=>set("urduName",e.target.value)}/></label>
  <label className="text-xs font-semibold">Category<input className={inp} value={f.category} onChange={e=>set("category",e.target.value)} list="pf-cats"/>
   <datalist id="pf-cats"><option value="Honey"/><option value="Desi Ghee"/><option value="Panjiri"/><option value="Shilajit"/></datalist></label>
  <label className="text-xs font-semibold">Stock Quantity<input type="number" min={0} className={inp} value={f.stock} onChange={e=>set("stock",Number(e.target.value))}/></label>
  <label className="text-xs font-semibold">Short Description<input className={inp} value={f.shortDesc} onChange={e=>set("shortDesc",e.target.value)}/></label>
 </div>
 <label className="text-xs font-semibold">Description<textarea className={inp} rows={3} value={f.description} onChange={e=>set("description",e.target.value)}/></label>
 <div className="grid sm:grid-cols-2 gap-4">
  <ImageField label="Main Image (URL or upload)" value={f.image} onChange={v=>set("image",v)}/>
  <label className="text-xs font-semibold">Gallery Image URLs (one per line)
   <textarea className={inp} rows={3} value={(f.gallery||[]).join("\n")} onChange={e=>set("gallery",e.target.value.split("\n").map((x:string)=>x.trim()).filter(Boolean))} placeholder={"/images/logo.jpg"}/></label>
 </div>
 <div>
  <p className="text-xs font-semibold mb-2">Variants (size label / price Rs)</p>
  <div className="grid gap-2">{f.variants.map((v:any,i:number)=><div key={i} className="flex gap-2">
   <input aria-label="Variant label" className={inp} value={v.label} placeholder="500g" onChange={e=>{const vs=[...f.variants];vs[i]={...vs[i],label:e.target.value};set("variants",vs);}}/>
   <input aria-label="Price Rs" type="number" min={0} className={inp} value={v.price} onChange={e=>{const vs=[...f.variants];vs[i]={...vs[i],price:Number(e.target.value)};set("variants",vs);}}/>
   <button type="button" aria-label="Remove variant" disabled={f.variants.length<=1} onClick={()=>set("variants",f.variants.filter((_:any,x:number)=>x!==i))}
    className="shrink-0 px-3 rounded-xl border border-red-200 text-red-700 font-bold disabled:opacity-40">×</button>
  </div>)}</div>
  <button type="button" onClick={()=>set("variants",[...f.variants,{label:"",price:0}])} className="mt-2 text-sm font-bold text-[#a87b12] underline">+ Add variant</button>
 </div>
 <div className="flex flex-wrap gap-3 items-center">
  <label className="text-sm font-semibold flex gap-2 items-center"><input type="checkbox" checked={!!f.active} onChange={e=>set("active",e.target.checked?1:0)}/> Active (visible in shop)</label>
  <button className="bg-[#a87b12] text-white font-bold px-6 py-2.5 rounded-full">{isNew?"Add Product":"Save Changes"}</button>
  {onDelete&&<button type="button" onClick={onDelete} className="text-red-700 font-semibold">Delete</button>}
 </div></form>;}
