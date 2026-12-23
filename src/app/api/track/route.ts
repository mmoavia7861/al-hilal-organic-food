import {NextResponse} from "next/server"; import {trackOrder} from "@/lib/db";
// Tracking ID only — no phone number required.
export async function POST(req:Request){const {id}=await req.json().catch(()=>({}));const o=trackOrder(String(id||""));
 return o?NextResponse.json(o):NextResponse.json({error:"This Tracking ID was not found. Please check it and try again."},{status:404});}
