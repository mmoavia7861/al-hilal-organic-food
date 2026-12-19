import {redirect} from "next/navigation"; import {adminExists,getSetting} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin"; import SettingsClient from "./client";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Settings",robots:{index:false}};
export default async function Page(){if(!adminExists())redirect("/admin/setup");if(!(await isAdmin()))redirect("/admin/login");
 return <AdminShell title="Settings"><SettingsClient initial={{announcement:getSetting("announcement","Free Delivery All Pakistan · Cash on Delivery"),deliveryNote:getSetting("deliveryNote","Free delivery, COD"),googleReviewsUrl:getSetting("googleReviewsUrl","")}} /></AdminShell>;}
