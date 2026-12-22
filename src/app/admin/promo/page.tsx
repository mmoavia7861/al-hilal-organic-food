import {redirect} from "next/navigation"; import {adminExists,getPromoCodes} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin"; import PromoClient from "./client";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Promo Codes",robots:{index:false}};
export default async function Page(){if(!adminExists())redirect("/admin/setup");if(!(await isAdmin()))redirect("/admin/login");
 return <AdminShell title="Promo Codes"><PromoClient initial={getPromoCodes()}/></AdminShell>;}
