import {NextResponse} from "next/server"; import {setOrderStatus,deleteOrder} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const {id,status,action}=await req.json();
 if(action==="delete"){deleteOrder(id);return NextResponse.json({ok:true});}
 setOrderStatus(id,status); return NextResponse.json({ok:true});}
