"use client"; import {useState} from "react"; import {ImageField,adminInp} from "@/components/admin";
export default function HeroClient({initial}:{initial:any}){
 const [slides,setSlides]=useState<any[]>(initial.slides||[]);
 const [interval,setIntervalSec]=useState<number>(initial.interval||4);
 const [newSrc,setNewSrc]=useState(""); const [msg,setMsg]=useState("");
 const move=(i:number,d:number)=>{const j=i+d;if(j<0||j>=slides.length)return;const a=[...slides];[a[i],a[j]]=[a[j],a[i]];setSlides(a);};
 async function save(){const r=await fetch("/api/admin/hero",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({slides,interval})});
  const d=await r.json().catch(()=>({}));setMsg(r.ok?"Hero slider saved ✓ — home page hero will slide these pictures.":(d.error||"Save failed"));}
 return <div className="grid gap-4 max-w-3xl">
  <div className="bg-white border border-[#ddd6b8] rounded-3xl p-6 grid gap-4">
   <h2 className="font-serif text-xl font-bold text-[#14532d]">Hero Slider Pictures</h2>
   <p className="text-sm text-[#52796f]">These pictures slide on the home page hero, one after another. The price chip under the picture changes with each slide — set each slide\u2019s product name, starting price, size and product link below. Add, remove or reorder, then press Save.</p>
   <ImageField label="Add a picture (upload or paste URL)" value={newSrc} onChange={setNewSrc}/>
   <div><button type="button" disabled={!newSrc} onClick={()=>{setSlides([...slides,{src:newSrc,alt:"PashaFood",name:"",price:0,unit:"500g",href:"/shop"}]);setNewSrc("");}}
    className="bg-[#14532d] text-white font-bold px-6 py-2.5 rounded-full disabled:opacity-40">+ Add Picture</button></div>
   <label className="flex items-center gap-3 font-semibold text-[#14532d]">Slide every
    <input type="number" min={1} max={30} value={interval} onChange={e=>setIntervalSec(Number(e.target.value)||4)} className={adminInp+" !w-24"}/> seconds</label>
  </div>
  {slides.map((s,i)=><div key={i} className="bg-white border border-[#ddd6b8] rounded-2xl p-3 flex items-center gap-3 flex-wrap">
   {/* eslint-disable-next-line @next/next/no-img-element */}
   <img src={s.src} alt="" className="w-16 h-16 rounded-xl object-contain border border-[#ddd6b8]"/>
   <div className="grow min-w-[140px]"><b className="text-[#14532d]">Picture {i+1}</b>
    <input value={s.alt||""} placeholder="Picture description (alt text)" className={adminInp+" mt-1"}
     onChange={e=>{const a=[...slides];a[i]={...a[i],alt:e.target.value};setSlides(a);}}/>
    <div className="grid grid-cols-2 gap-2 mt-2">
     <label className="text-xs font-bold text-[#52796f]">Product name (chip)<input value={s.name||""} placeholder="e.g. Small Bee Honey" className={adminInp+" mt-1"}
      onChange={e=>{const a=[...slides];a[i]={...a[i],name:e.target.value};setSlides(a);}}/></label>
     <label className="text-xs font-bold text-[#52796f]">Starting price (Rs)<input type="number" min={0} value={s.price||""} placeholder="e.g. 2000" className={adminInp+" mt-1"}
      onChange={e=>{const a=[...slides];a[i]={...a[i],price:Number(e.target.value)||0};setSlides(a);}}/></label>
     <label className="text-xs font-bold text-[#52796f]">Size<input value={s.unit||""} placeholder="e.g. 500g" className={adminInp+" mt-1"}
      onChange={e=>{const a=[...slides];a[i]={...a[i],unit:e.target.value};setSlides(a);}}/></label>
     <label className="text-xs font-bold text-[#52796f]">Product link<input value={s.href||""} placeholder="/product/small-bee-honey" className={adminInp+" mt-1"}
      onChange={e=>{const a=[...slides];a[i]={...a[i],href:e.target.value};setSlides(a);}}/></label>
    </div></div>
   <button type="button" disabled={i===0} onClick={()=>move(i,-1)} className="px-3 py-2 rounded-full border border-[#c9bd8f] font-semibold text-sm disabled:opacity-40">↑ Up</button>
   <button type="button" disabled={i===slides.length-1} onClick={()=>move(i,1)} className="px-3 py-2 rounded-full border border-[#c9bd8f] font-semibold text-sm disabled:opacity-40">↓ Down</button>
   <button type="button" onClick={()=>{if(confirm("Remove this hero picture?"))setSlides(slides.filter((_,x)=>x!==i));}}
    className="px-3 py-2 rounded-full bg-red-50 text-red-800 border border-red-200 font-semibold text-sm">Remove</button>
  </div>)}
  {msg&&<p className="font-semibold text-green-800" role="status">{msg}</p>}
  <div><button type="button" onClick={save} className="bg-[#a87b12] text-white font-bold px-8 py-3.5 rounded-full">Save Hero Slider</button></div>
 </div>;}
