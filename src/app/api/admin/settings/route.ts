import {NextResponse} from "next/server"; import {setSetting} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
const KEYS=["announcement","deliveryNote","googleReviewsUrl"];
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json();
 if(b.googleReviewsUrl && !/^https:\/\//i.test(String(b.googleReviewsUrl).trim())) return NextResponse.json({error:"Google Reviews link must start with https://"},{status:400});
 for(const k of KEYS) if(k in b) setSetting(k,String(b[k]).trim()); return NextResponse.json({ok:true});}
