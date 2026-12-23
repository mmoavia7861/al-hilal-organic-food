import {redirect} from "next/navigation"; import {adminExists,getSetting} from "@/lib/db"; import {isAdmin} from "@/lib/auth"; import {AdminShell} from "@/components/admin"; import HeroClient from "./client"; import {DEFAULT_HERO_SLIDES,DEFAULT_HERO_INTERVAL} from "@/components/hero-slider";
export const dynamic="force-dynamic"; export const metadata={title:"Admin Hero Slider",robots:{index:false}};
export default async function Page(){if(!adminExists())redirect("/admin/setup");if(!(await isAdmin()))redirect("/admin/login");
 let initial={slides:DEFAULT_HERO_SLIDES,interval:DEFAULT_HERO_INTERVAL};
 try{const h=JSON.parse(getSetting("heroSlider",""));if(h?.slides?.length)initial={slides:h.slides,interval:Number(h.interval)>0?Number(h.interval):DEFAULT_HERO_INTERVAL};}catch{}
 return <AdminShell title="Hero Slider"><HeroClient initial={initial}/></AdminShell>;}
