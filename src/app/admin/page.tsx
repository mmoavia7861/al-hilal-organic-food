import {redirect} from "next/navigation"; import Link from "next/link";
import {adminExists,getAllProducts,getOrders,getAllReviews,rs} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Dashboard",robots:{index:false}};
export default async function Admin(){if(!adminExists())redirect("/admin/setup"); if(!(await isAdmin()))redirect("/admin/login");
 const products=getAllProducts(),orders=getOrders(),pendingReviews=getAllReviews().filter(r=>r.status==="Pending").length;const revenue=orders.filter(o=>o.status!=="Cancelled").reduce((s,o)=>s+o.total,0);
 const cards=[["Products",products.length,"/admin/products"],["Orders",orders.length,"/admin/orders"],["Pending Orders",orders.filter(o=>o.status==="Pending").length,"/admin/orders"],["Order Value",rs(revenue),"/admin/orders"],["Pending Reviews",pendingReviews,"/admin/reviews"]];
 return <AdminShell title="Admin Dashboard"><div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
 {cards.map(([t,v,h])=><Link key={t as string} href={h as string} className="bg-white border border-[#ecdcc0] rounded-3xl p-6 hover:shadow"><p className="text-sm text-[#7a5c38] font-semibold">{t}</p><p className="text-3xl font-bold text-[#4a2c14] mt-2">{v}</p></Link>)}
 </div><h2 className="font-serif text-2xl font-bold text-[#4a2c14] mt-10">Latest Orders</h2>
 <div className="grid gap-3 mt-4">{orders.slice(0,5).map(o=><div key={o.id} className="bg-white border border-[#ecdcc0] rounded-2xl p-4 flex flex-wrap gap-2 justify-between"><span><b>{o.id}</b> · {o.customerName} · {o.city}</span><span>{rs(o.total)} · <b>{o.status}</b></span></div>)}
 {orders.length===0&&<p className="text-[#7a5c38]">No orders yet.</p>}</div></AdminShell>;}
