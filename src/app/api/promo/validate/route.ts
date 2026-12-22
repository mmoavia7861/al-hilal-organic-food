import {NextResponse} from "next/server"; import {validatePromo} from "@/lib/db";
export async function POST(req:Request){
 const b=await req.json().catch(()=>({}));
 const subtotal=Math.max(0,Math.floor(Number(b.subtotal)||0));
 const v=validatePromo(String(b.code||""),subtotal);
 if(!v.ok)return NextResponse.json({ok:false,error:v.error},{status:400});
 return NextResponse.json(v);}
