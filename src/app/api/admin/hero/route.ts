import {NextResponse} from "next/server"; import {setSetting} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json();
 const slides=(Array.isArray(b.slides)?b.slides:[])
  .map((s:any)=>({src:String(s?.src||"").trim(),alt:String(s?.alt||"PashaFood").slice(0,120)}))
  .filter((s:any)=>s.src && (/^\/images\//.test(s.src)||/^https:\/\//i.test(s.src)||/^data:image\//.test(s.src)))
  .slice(0,20);
 if(!slides.length)return NextResponse.json({error:"Add at least one hero picture."},{status:400});
 const interval=Math.max(1,Math.min(30,Number(b.interval)||4));
 setSetting("heroSlider",JSON.stringify({slides,interval}));
 return NextResponse.json({ok:true,slides:slides.length,interval});}
