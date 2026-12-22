import {NextResponse} from "next/server"; import {saveProduct,deleteProduct} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{const b=await req.json(); if(b.deleteId){deleteProduct(b.deleteId);return NextResponse.json({ok:true});}
  if(!b.name||!b.variants?.length)return NextResponse.json({error:"Name and at least one size/price required."},{status:400});
  if(b.variants.some((v:any)=>!v.label||!(Number(v.price)>=0)))return NextResponse.json({error:"Every variant needs a label and a price."},{status:400});
  if(b.image&&String(b.image).startsWith("data:")&&String(b.image).length>2_100_000)return NextResponse.json({error:"Image too large — max about 1.5 MB."},{status:400});
  const slug=saveProduct(b); return NextResponse.json({ok:true,slug});}
 catch(e:any){return NextResponse.json({error:e.message||"Save failed"},{status:400});}}
