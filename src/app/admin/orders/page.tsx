import {redirect} from "next/navigation"; import {adminExists,getOrders} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin"; import OrdersClient from "./client";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Orders",robots:{index:false}};
export default async function Page(){if(!adminExists())redirect("/admin/setup");if(!(await isAdmin()))redirect("/admin/login");
 return <AdminShell title="Orders"><OrdersClient initial={getOrders()}/></AdminShell>;}
