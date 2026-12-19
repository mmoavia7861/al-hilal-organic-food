import {NextResponse} from "next/server"; import {setSetting} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json(); for(const [k,v] of Object.entries(b)) setSetting(k,String(v)); return NextResponse.json({ok:true});}
