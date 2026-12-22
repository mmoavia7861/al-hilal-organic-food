import {getProducts,getPublishedPosts} from "@/lib/db"; import {SITE} from "@/lib/site";
export const dynamic="force-dynamic";
export default function sitemap(){const pages=["","/shop","/blog","/honey-price-in-pakistan","/about","/contact","/policies","/track-order"];
 return [...pages.map(p=>({url:SITE.url+p})),...getProducts().map(p=>({url:`${SITE.url}/product/${p.slug}`})),
  ...getPublishedPosts().map(p=>({url:`${SITE.url}/blog/${p.slug}`,lastModified:p.updatedAt}))];}
