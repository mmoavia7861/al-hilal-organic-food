import {NextResponse} from "next/server"; import {trackOrder} from "@/lib/db";
export async function POST(req:Request){const {id,phone}=await req.json();const o=trackOrder(String(id||""),String(phone||""));
 return o?NextResponse.json(o):NextResponse.json({error:"Order nahi mila — number check karein."},{status:404});}
