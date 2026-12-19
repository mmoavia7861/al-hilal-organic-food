import {NextResponse} from "next/server"; import {getAdminHash} from "@/lib/db"; import {verifyPw,makeSession} from "@/lib/auth";
export async function POST(req:Request){const {password}=await req.json();const h=getAdminHash();
 if(!h||!password||!verifyPw(password,h))return NextResponse.json({error:"Wrong password."},{status:401});
 const r=NextResponse.json({ok:true});r.cookies.set("ah_admin",makeSession(),{httpOnly:true,sameSite:"lax",path:"/",maxAge:60*60*24*7});return r;}
