"use client"; import {useState} from "react"; import {useRouter} from "next/navigation";
import {ImageField,adminInp as inp} from "@/components/admin";
const toLocal=(iso:string|null)=>{if(!iso)return "";const d=new Date(iso);if(isNaN(d.getTime()))return "";
 const pad=(n:number)=>String(n).padStart(2,"0");return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;};
export default function BlogClient({initial}:{initial:any[]}){const router=useRouter();
 const [list,setList]=useState(initial);const [msg,setMsg]=useState("");
 async function save(p:any){const r=await fetch("/api/admin/blog",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(p)});
  const d=await r.json().catch(()=>({}));setMsg(r.ok?`Saved: ${p.title} ✓ (${d.slug})`:(d.error||"Save failed"));if(r.ok)router.refresh();}
 async function del(p:any){if(!confirm(`Ye blog delete (remove) kar dein?\n\n"${p.title}"`))return;const r=await fetch("/api/admin/blog",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({deleteId:p.id})});
  if(r.ok)setList(list.filter(x=>x.id!==p.id));}
 const blank={id:0,slug:"",title:"",excerpt:"",body:"",image:"/images/pure-honey.jpg",tags:"",status:"Draft",publishAt:""};
 return <div>{msg&&<p className="mb-4 font-semibold text-green-800" role="status">{msg}</p>}
 <a href="#new-blog" className="inline-block bg-[#a87b12] text-white font-bold text-lg px-8 py-3.5 rounded-full mb-4">＋ Add New Blog</a>
 <p className="text-sm text-[#52796f] mb-4">Har blog ke neeche <b>Save Changes</b> (edit) aur <b>Delete</b> (remove) button hai. Published posts appear on /blog automatically once their publish date/time arrives — schedule future posts here and they go live on their own. Drafts stay hidden.</p>
 <div className="grid gap-4">{[...list,blank].map((p)=><PostForm key={p.id||"new"} p={p} isNew={!p.id} onSave={save} onDelete={p.id?()=>del(p):undefined}/>)}</div></div>;}
function PostForm({p,isNew,onSave,onDelete}:any){
 const [f,setF]=useState({...p,publishAt:toLocal(p.publishAt)});
 const set=(k:string,v:any)=>setF((prev:any)=>({...prev,[k]:v}));
 const slugify=(t:string)=>t.toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 const scheduled=f.status==="Published"&&f.publishAt&&new Date(f.publishAt)>new Date();
 return <form id={isNew?"new-blog":undefined} onSubmit={e=>{e.preventDefault();onSave(f);}} className="bg-white border border-[#ddd6b8] rounded-3xl p-5 grid gap-3">
 <h3 className="font-bold text-[#14532d] flex flex-wrap gap-2 items-center">{isNew?"＋ New Blog Post":p.title}
  {!isNew&&<span className={`text-xs px-2.5 py-1 rounded-full ${scheduled?"bg-amber-100 text-amber-900":f.status==="Published"?"bg-green-50 text-green-900":"bg-red-50 text-red-800"}`}>{scheduled?"Scheduled":f.status}</span>}</h3>
 <div className="grid sm:grid-cols-2 gap-3">
  <label className="text-xs font-semibold">Title<input className={inp} value={f.title} required
   onChange={e=>{set("title",e.target.value);if(isNew&&!f.slugTouched)set("slug",slugify(e.target.value));}}/></label>
  <label className="text-xs font-semibold">Slug (URL)<input className={inp} value={f.slug} placeholder="post-slug"
   onChange={e=>setF((prev:any)=>({...prev,slug:e.target.value,slugTouched:true}))}/></label>
 </div>
 <label className="text-xs font-semibold">Excerpt (short summary)<textarea className={inp} rows={2} value={f.excerpt} onChange={e=>set("excerpt",e.target.value)}/></label>
 <label className="text-xs font-semibold">Body (blank line = new paragraph)<textarea className={inp} rows={9} value={f.body} required onChange={e=>set("body",e.target.value)}/></label>
 <div className="grid sm:grid-cols-2 gap-4">
  <ImageField label="Cover Image (URL or upload)" value={f.image} onChange={v=>set("image",v)}/>
  <div className="grid gap-3 content-start">
   <label className="text-xs font-semibold">Tags (comma separated)<input className={inp} value={f.tags} onChange={e=>set("tags",e.target.value)} placeholder="shahad, honey"/></label>
   <div className="grid grid-cols-2 gap-3">
    <label className="text-xs font-semibold">Status<select className={inp} value={f.status} onChange={e=>set("status",e.target.value)}>
     <option>Draft</option><option>Published</option></select></label>
    <label className="text-xs font-semibold">Publish Date/Time<input type="datetime-local" className={inp} value={f.publishAt} onChange={e=>set("publishAt",e.target.value)}/></label>
   </div>
   <p className="text-xs text-[#52796f]">Future date + Published = auto-publishes then. Empty = publish immediately.</p>
  </div>
 </div>
 <div className="flex flex-wrap gap-3 items-center">
  <button className="bg-[#a87b12] text-white font-bold px-6 py-2.5 rounded-full">{isNew?"＋ Add Blog":"Save Changes"}</button>
  {!isNew&&<a href={`/blog/${p.slug}`} target="_blank" className="text-sm font-bold text-[#14532d] underline">View post</a>}
  {onDelete&&<button type="button" onClick={onDelete} className="bg-red-700 text-white font-bold px-5 py-2.5 rounded-full">🗑 Delete (Remove)</button>}
 </div></form>;}
