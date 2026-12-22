import {redirect} from "next/navigation"; import {adminExists,getCustomers,getOrderCustomers,getAdmins} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin"; import PeopleClient from "./client";
export const dynamic="force-dynamic"; export const metadata={title:"Admin People",robots:{index:false}};
export default async function Page(){if(!adminExists())redirect("/admin/setup");if(!(await isAdmin()))redirect("/admin/login");
 return <AdminShell title="People"><PeopleClient customers={getCustomers()} orderCustomers={getOrderCustomers()} admins={getAdmins()}/></AdminShell>;}
