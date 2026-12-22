import {NextResponse} from "next/server"; import {setSetting} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
const KEYS=["announcement","deliveryNote","googleReviewsUrl","whatsappNumber","deliveryCharge","freeDeliveryThreshold","codEnabled"];
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json();
 if(b.googleReviewsUrl && !/^https:\/\//i.test(String(b.googleReviewsUrl).trim())) return NextResponse.json({error:"Google Reviews link must start with https://"},{status:400});
 if(b.whatsappNumber!==undefined && String(b.whatsappNumber).replace(/[^0-9]/g,"").length<10) return NextResponse.json({error:"WhatsApp number must be at least 10 digits (international format)."},{status:400});
 for(const k of ["deliveryCharge","freeDeliveryThreshold"]) if(k in b && (Number(b[k])<0||!Number.isFinite(Number(b[k])))) return NextResponse.json({error:k+" must be 0 or more."},{status:400});
 for(const k of KEYS) if(k in b) setSetting(k,k==="whatsappNumber"?String(b[k]).replace(/[^0-9]/g,""):String(b[k]).trim());
 return NextResponse.json({ok:true});}
