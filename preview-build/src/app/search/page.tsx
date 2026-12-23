import {getProducts} from "@/lib/db"; import {ProductCard} from "@/components/ui";
export const metadata={title:"Search"};
export default function Search(){const all=getProducts();
 return <div className="max-w-7xl mx-auto px-4 pt-10"><h1 className="font-serif text-4xl font-bold text-[#14532d]">Search</h1>
 <form action="../shop/" className="mt-5 flex gap-2 max-w-xl"><input name="q" placeholder="Shahad, ghee, panjiri…" className="flex-1 border border-[#c9bd8f] rounded-full px-5 py-3 bg-white"/>
 <button className="ah-btn bg-[#a87b12] text-white font-bold px-6 rounded-full">Dhoondein</button></form>
 <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mt-8">{all.map(p=><ProductCard key={p.slug} p={p}/>)}</div></div>;}
