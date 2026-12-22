import {redirect} from "next/navigation"; import {adminExists,getAllPosts} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin"; import BlogClient from "./client";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Blog",robots:{index:false}};
export default async function Page(){if(!adminExists())redirect("/admin/setup");if(!(await isAdmin()))redirect("/admin/login");
 return <AdminShell title="Blog"><BlogClient initial={getAllPosts()}/></AdminShell>;}
