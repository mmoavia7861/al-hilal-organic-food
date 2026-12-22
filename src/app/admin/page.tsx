import {redirect} from "next/navigation"; import Link from "next/link";
import {adminExists,getAllProducts,getOrders,getAllReviews,getAllPosts,getPromoCodes,getCustomers,getOrderCustomers,rs} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Dashboard",robots:{index:false}};
export default async function Admin(){if(!adminExists())redirect("/admin/setup"); if(!(await isAdmin()))redirect("/admin/login");
 const products=getAllProducts(),orders=getOrders(),pendingReviews=getAllReviews().filter(r=>r.status==="Pending").length;
 const revenue=orders.filter(o=>o.status!=="Cancelled").reduce((s,o)=>s+o.total,0);
 const posts=getAllPosts(),promos=getPromoCodes();
 const customers=new Set([...getOrderCustomers().map(c=>c.phone),...getCustomers().map(c=>c.phone)]).size;
 const lowStock=products.filter(p=>p.stock<=10);
 const cards:[string,string|number,string][]=[["Products",products.length,"/admin/products"],["Orders",orders.length,"/admin/orders"],
  ["Pending Orders",orders.filter(o=>o.status==="Pending").length,"/admin/orders"],["Order Value",rs(revenue),"/admin/orders"],
  ["Pending Reviews",pendingReviews,"/admin/reviews"],["Blog Posts",posts.length,"/admin/blog"],
  ["Promo Codes",promos.filter(p=>p.active).length+" active / "+promos.length,"/admin/promo"],["Customers",customers,"/admin/people"],
  ["Low Stock (≤10)",lowStock.length,"/admin/products"]];
 return <AdminShell title="Admin Dashboard"><div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
 {cards.map(([t,v,h])=><Link key={t} href={h} className="bg-white border border-[#ddd6b8] rounded-3xl p-6 hover:shadow"><p className="text-sm text-[#52796f] font-semibold">{t}</p><p className="text-3xl font-bold text-[#14532d] mt-2">{v}</p></Link>)}
 </div>
 {lowStock.length>0&&<div className="mt-6 bg-amber-50 border border-amber-200 rounded-3xl p-5"><p className="font-bold text-amber-900">Low stock</p>
  <p className="text-sm text-amber-900 mt-1">{lowStock.map(p=>`${p.name}: ${p.stock}`).join(" · ")}</p></div>}
 <h2 className="font-serif text-2xl font-bold text-[#14532d] mt-10">Latest Orders</h2>
 <div className="grid gap-3 mt-4">{orders.slice(0,5).map(o=><div key={o.id} className="bg-white border border-[#ddd6b8] rounded-2xl p-4 flex flex-wrap gap-2 justify-between"><span><b>{o.id}</b> · {o.customerName} · {o.city}</span><span>{rs(o.total)} · <b>{o.status}</b></span></div>)}
 {orders.length===0&&<p className="text-[#52796f]">No orders yet.</p>}</div></AdminShell>;}
