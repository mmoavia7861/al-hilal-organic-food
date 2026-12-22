import {NextResponse} from "next/server"; import {z} from "zod"; import {createOrder} from "@/lib/db";
const S=z.object({customerName:z.string().min(2),phone:z.string().min(10),address:z.string().min(8),city:z.string().min(2),note:z.string().optional(),promoCode:z.string().optional(),
 items:z.array(z.object({slug:z.string(),variantLabel:z.string(),qty:z.number()})).min(1)});
export async function POST(req:Request){try{const body=S.parse(await req.json());return NextResponse.json(createOrder(body));}
 catch(e:any){return NextResponse.json({error:e?.issues?"Naam, number aur pata theek se likhein.":(e.message||"Order failed")},{status:400});}}
