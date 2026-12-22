import {NextResponse} from "next/server"; import {savePromoCode,deletePromoCode} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{const b=await req.json(); if(b.deleteId){deletePromoCode(b.deleteId);return NextResponse.json({ok:true});}
  if(!b.code||!(Number(b.value)>0))return NextResponse.json({error:"Code and a discount value above 0 are required."},{status:400});
  const id=savePromoCode(b);return NextResponse.json({ok:true,id});}
 catch(e:any){return NextResponse.json({error:e.message||"Save failed"},{status:400});}}
