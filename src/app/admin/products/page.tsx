import {redirect} from "next/navigation"; import {adminExists,getAllProducts} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin"; import ProductsClient from "./client";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Products",robots:{index:false}};
export default async function Page(){if(!adminExists())redirect("/admin/setup");if(!(await isAdmin()))redirect("/admin/login");
 return <AdminShell title="Products & Prices"><ProductsClient initial={getAllProducts()}/></AdminShell>;}
