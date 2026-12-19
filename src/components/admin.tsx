"use client"; import Link from "next/link"; import {usePathname,useRouter} from "next/navigation";
export function AdminShell({title,children}:{title:string;children:React.ReactNode}){const path=usePathname();const router=useRouter();
 const links=[["Dashboard","/admin"],["Products","/admin/products"],["Orders","/admin/orders"],["Reviews","/admin/reviews"],["Settings","/admin/settings"]];
 return <div className="max-w-7xl mx-auto px-4 pt-8 pb-4"><div className="flex flex-wrap items-center gap-3">
 <h1 className="font-serif text-3xl font-bold text-[#4a2c14] mr-auto">{title}</h1>
 {links.map(([t,h])=><Link key={h} href={h} className={`px-4 py-2 rounded-full font-semibold text-sm ${path===h?"bg-[#4a2c14] text-white":"bg-white border border-[#d9c39a] text-[#5b3a1a]"}`}>{t}</Link>)}
 <button onClick={async()=>{await fetch("/api/admin/logout",{method:"POST"});router.push("/admin/login");}} className="px-4 py-2 rounded-full font-semibold text-sm bg-red-50 text-red-800 border border-red-200">Logout</button>
 </div><div className="mt-6">{children}</div></div>;}
export function AuthForm({mode}:{mode:"login"|"setup"}){const router=useRouter();
 async function submit(e:any){e.preventDefault();const pw=new FormData(e.target).get("password");
  const r=await fetch(`/api/admin/${mode}`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({password:pw})});
  const d=await r.json(); if(!r.ok){alert(d.error);return;} router.push("/admin");router.refresh();}
 return <div className="max-w-md mx-auto px-4 pt-16"><form onSubmit={submit} className="bg-white border border-[#ecdcc0] rounded-3xl p-7 grid gap-4">
 <h1 className="font-serif text-3xl font-bold text-[#4a2c14]">{mode==="setup"?"Set Admin Password":"Admin Login"}</h1>
 <p className="text-sm text-[#7a5c38]">{mode==="setup"?"First run: choose a strong password (min 8 characters). This protects products, prices and orders.":"Enter your admin password."}</p>
 <input name="password" type="password" required minLength={8} className="border border-[#d9c39a] rounded-2xl px-4 py-3" placeholder="Password"/>
 <button className="bg-[#b97a1e] text-white font-bold py-3.5 rounded-full">{mode==="setup"?"Create Admin & Open Dashboard":"Login"}</button></form></div>;}
