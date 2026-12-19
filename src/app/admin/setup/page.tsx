import {redirect} from "next/navigation"; import {adminExists} from "@/lib/db"; import {AuthForm} from "@/components/admin";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Setup",robots:{index:false}};
export default function Page(){if(adminExists())redirect("/admin/login");return <AuthForm mode="setup"/>;}
