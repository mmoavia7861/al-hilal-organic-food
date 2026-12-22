import {NextResponse} from "next/server"; import {saveBlogPost,deleteBlogPost} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{const b=await req.json(); if(b.deleteId){deleteBlogPost(b.deleteId);return NextResponse.json({ok:true});}
  if(!b.title||!b.body)return NextResponse.json({error:"Title and body are required."},{status:400});
  if(b.image&&String(b.image).startsWith("data:")&&String(b.image).length>2_100_000)return NextResponse.json({error:"Image too large — max about 1.5 MB."},{status:400});
  return NextResponse.json({ok:true,...saveBlogPost(b)});}
 catch(e:any){return NextResponse.json({error:e.message||"Save failed"},{status:400});}}
