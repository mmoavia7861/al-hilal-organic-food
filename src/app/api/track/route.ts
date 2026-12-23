import {NextResponse} from "next/server"; import {trackOrder} from "@/lib/db";
export async function POST(req:Request){const {id,phone}=await req.json();const o=trackOrder(String(id||""),String(phone||""));
 return o?NextResponse.json(o):NextResponse.json({error:"Tracking ID or phone number is incorrect. Please check both and try again."},{status:404});}
