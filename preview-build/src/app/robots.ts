import {SITE} from "@/lib/site";
export default function robots(){return {rules:{userAgent:"*",allow:"/",disallow:["/admin","/api","/cart","/checkout"]},sitemap:SITE.url+"/sitemap.xml"};}

export const dynamic="force-static";
