import {redirect} from "next/navigation"; import {adminExists} from "@/lib/db"; import {AuthForm} from "@/components/admin";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Login",robots:{index:false}};
export default function Page(){if(!adminExists())redirect("/admin/setup");return <AuthForm mode="login"/>;}
