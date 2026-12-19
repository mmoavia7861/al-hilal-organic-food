import {NextResponse} from "next/server"; import {setOrderStatus} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const {id,status}=await req.json(); setOrderStatus(id,status); return NextResponse.json({ok:true});}
