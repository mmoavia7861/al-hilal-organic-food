import {getProducts} from "@/lib/db"; import {ProductCard} from "@/components/ui";
export const dynamic="force-dynamic"; export const metadata={title:"Search"};
export default async function Search({searchParams}:{searchParams:Promise<{q?:string}>}){const {q=""}=await searchParams;
 const all=getProducts(); const res=q?all.filter(p=>(p.name+" "+p.category+" "+p.shortDesc).toLowerCase().includes(q.toLowerCase())):all;
 return <div className="max-w-7xl mx-auto px-4 pt-10"><h1 className="font-serif text-4xl font-bold text-[#14532d]">Search</h1>
 <form className="mt-5 flex gap-2 max-w-xl"><input name="q" defaultValue={q} placeholder="Shahad, ghee, panjiri…" className="flex-1 border border-[#c9bd8f] rounded-full px-5 py-3 bg-white"/>
 <button className="ah-btn bg-[#a87b12] text-white font-bold px-6 rounded-full">Dhoondein</button></form>
 {res.length===0?<p className="mt-8 text-[#52796f]">“{q}” ke liye kuch nahi mila. <a className="underline" href="/shop">Sab products dekhein</a></p>
 :<div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mt-8">{res.map(p=><ProductCard key={p.slug} p={p}/>)}</div>}</div>;}
