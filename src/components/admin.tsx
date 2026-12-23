"use client"; import Link from "next/link"; import {usePathname,useRouter} from "next/navigation";
export function AdminShell({title,children}:{title:string;children:React.ReactNode}){const path=usePathname();const router=useRouter();
 const links=[["Dashboard","/admin"],["Products","/admin/products"],["Orders","/admin/orders"],["People","/admin/people"],["Blog","/admin/blog"],["Promo Codes","/admin/promo"],["Reviews","/admin/reviews"],["Hero Slider","/admin/hero"],["Settings","/admin/settings"]];
 return <div className="max-w-7xl mx-auto px-4 pt-8 pb-4"><div className="flex flex-wrap items-center gap-3">
 <h1 className="font-serif text-3xl font-bold text-[#14532d] mr-auto">{title}</h1>
 {links.map(([t,h])=><Link key={h} href={h} className={`px-4 py-2 rounded-full font-semibold text-sm ${path===h?"bg-[#14532d] text-white":"bg-white border border-[#c9bd8f] text-[#1b4332]"}`}>{t}</Link>)}
 <button onClick={async()=>{await fetch("/api/admin/logout",{method:"POST"});router.push("/admin/login");}} className="px-4 py-2 rounded-full font-semibold text-sm bg-red-50 text-red-800 border border-red-200">Logout</button>
 </div><div className="mt-6">{children}</div></div>;}
export function AuthForm({mode}:{mode:"login"|"setup"}){const router=useRouter();
 async function submit(e:any){e.preventDefault();const pw=new FormData(e.target).get("password");
  const r=await fetch(`/api/admin/${mode}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw})});
  const d=await r.json(); if(!r.ok){alert(d.error);return;} router.push("/admin");router.refresh();}
 return <div className="max-w-md mx-auto px-4 pt-16"><form onSubmit={submit} className="bg-white border border-[#ddd6b8] rounded-3xl p-7 grid gap-4">
 <h1 className="font-serif text-3xl font-bold text-[#14532d]">{mode==="setup"?"Set Admin Password":"Admin Login"}</h1>
 <p className="text-sm text-[#52796f]">{mode==="setup"?"First run: choose a strong password (min 8 characters). This protects products, prices and orders.":"Enter your admin password."}</p>
 <input name="password" type="password" required minLength={8} className="border border-[#c9bd8f] rounded-2xl px-4 py-3" placeholder="Password"/>
 <button className="bg-[#a87b12] text-white font-bold py-3.5 rounded-full">{mode==="setup"?"Create Admin & Open Dashboard":"Login"}</button></form></div>;}

// Image URL + upload (file -> data URL stored in DB, ~1.5MB guard, preview thumb)
export function ImageField({label,value,onChange}:{label:string;value:string;onChange:(v:string)=>void}){
 const inp="w-full border border-[#c9bd8f] rounded-xl px-3 py-2 bg-white text-sm";
 function onFile(e:any){const f=e.target.files?.[0];if(!f)return;
  if(f.size>1.5*1024*1024){alert("Image too large — max about 1.5 MB. Please compress it or paste an image URL instead.");e.target.value="";return;}
  const r=new FileReader();r.onload=()=>onChange(String(r.result));r.readAsDataURL(f);}
 return <div className="grid gap-2"><label className="text-xs font-semibold">{label}
  <input className={inp} value={value?.startsWith("data:")?"":(value||"")} placeholder="/images/... or https://... (or upload below)"
   onChange={e=>onChange(e.target.value)}/></label>
  <div className="flex items-center gap-3">
   {value?<img src={value} alt="Preview" className="w-16 h-16 rounded-xl object-contain border border-[#ddd6b8]"/>:<span className="text-xs text-[#52796f]">No image</span>}
   <label className="text-sm font-semibold bg-[#f3ecd7] border border-[#c9bd8f] rounded-full px-4 py-2 cursor-pointer">Upload image
    <input type="file" accept="image/*" className="hidden" onChange={onFile}/></label>
   {value?.startsWith("data:")&&<span className="text-xs text-[#52796f]">Uploaded image saved with the form</span>}
  </div></div>;
}
export const adminInp="w-full border border-[#c9bd8f] rounded-xl px-3 py-2 bg-white text-sm";
