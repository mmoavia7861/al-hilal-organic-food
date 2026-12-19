import {NextResponse} from "next/server"; import {adminExists,createAdmin} from "@/lib/db"; import {hashPw,makeSession} from "@/lib/auth";
export async function POST(req:Request){if(adminExists())return NextResponse.json({error:"Admin already set up."},{status:400});
 const {password}=await req.json(); if(!password||password.length<8)return NextResponse.json({error:"Password must be at least 8 characters."},{status:400});
 createAdmin(hashPw(password)); const r=NextResponse.json({ok:true});
 r.cookies.set("ah_admin",makeSession(),{httpOnly:true,sameSite:"lax",path:"/",maxAge:60*60*24*7}); return r;}
