import {getProducts} from "@/lib/db"; import {SITE} from "@/lib/site";
export default function sitemap(){const pages=["","/shop","/honey-price-in-pakistan","/about","/contact","/policies","/track-order"];
 return [...pages.map(p=>({url:SITE.url+p})),...getProducts().map(p=>({url:`${SITE.url}/product/${p.slug}`}))];}
