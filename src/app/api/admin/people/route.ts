import {NextResponse} from "next/server"; import {saveCustomer,deleteCustomer,deleteAdmin} from "@/lib/db"; import {isAdmin} from "@/lib/auth";
export async function POST(req:Request){if(!(await isAdmin()))return NextResponse.json({error:"Unauthorized"},{status:401});
 try{const b=await req.json();
  if(b.deleteCustomerId){deleteCustomer(b.deleteCustomerId);return NextResponse.json({ok:true});}
  if(b.deleteAdminId){deleteAdmin(b.deleteAdminId);return NextResponse.json({ok:true});}
  if(!b.name||!b.phone)return NextResponse.json({error:"Name and phone are required."},{status:400});
  const id=saveCustomer(b);return NextResponse.json({ok:true,id});}
 catch(e:any){return NextResponse.json({error:e.message||"Save failed"},{status:400});}}
