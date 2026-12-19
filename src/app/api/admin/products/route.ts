import {NextResponse} from "next/server"; import {saveProduct,deleteProduct} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 const b=await req.json(); if(b.deleteId){deleteProduct(b.deleteId);return NextResponse.json({ok:true});}
 if(!b.name||!b.variants?.length)return NextResponse.json({error:"Name and at least one size/price required."},{status:400});
 b.slug=b.slug||b.name.toLowerCase().replace(/[^a-z0-9]+/g,"-"); saveProduct(b); return NextResponse.json({ok:true});}
