"use client"; import {createContext,useContext,useEffect,useState} from "react";
export type CartItem={slug:string;name:string;image:string;variantLabel:string;price:number;qty:number};
const Ctx=createContext<any>(null);
export function CartProvider({children}:{children:React.ReactNode}){
 const [items,setItems]=useState<CartItem[]>([]);
 const [wishlist,setWishlist]=useState<any[]>([]);
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("ah_cart")||"[]"))}catch{}
  try{setWishlist(JSON.parse(localStorage.getItem("pf_wishlist")||"[]"))}catch{}},[]);
 const save=(n:CartItem[])=>{setItems(n);localStorage.setItem("ah_cart",JSON.stringify(n));};
 const add=(i:CartItem)=>{const ex=items.find(x=>x.slug===i.slug&&x.variantLabel===i.variantLabel);
  save(ex?items.map(x=>x===ex?{...x,qty:x.qty+i.qty}:x):[...items,i]);};
 const setQty=(idx:number,qty:number)=>save(items.map((x,i)=>i===idx?{...x,qty:Math.max(1,qty)}:x));
 const remove=(idx:number)=>save(items.filter((_,i)=>i!==idx));
 const clear=()=>save([]);
 const total=items.reduce((s,i)=>s+i.price*i.qty,0), count=items.reduce((s,i)=>s+i.qty,0);
 const saveWish=(n:any[])=>{setWishlist(n);localStorage.setItem("pf_wishlist",JSON.stringify(n));};
 const inWishlist=(slug:string)=>wishlist.some(x=>x.slug===slug);
 const toggleWishlist=(p:any)=>{ if(inWishlist(p.slug)) saveWish(wishlist.filter(x=>x.slug!==p.slug));
  else saveWish([...wishlist,{slug:p.slug,name:p.name,urduName:p.urduName||"",category:p.category||"",shortDesc:p.shortDesc||"",image:p.image,variants:p.variants}]); };
 const removeWishlist=(slug:string)=>saveWish(wishlist.filter(x=>x.slug!==slug));
 return <Ctx.Provider value={{items,add,setQty,remove,clear,total,count,wishlist,inWishlist,toggleWishlist,removeWishlist}}>{children}</Ctx.Provider>;
}
export const useCart=():{items:CartItem[];add:(i:CartItem)=>void;setQty:(i:number,q:number)=>void;remove:(i:number)=>void;clear:()=>void;total:number;count:number;
 wishlist:any[];inWishlist:(s:string)=>boolean;toggleWishlist:(p:any)=>void;removeWishlist:(s:string)=>void}=>useContext(Ctx);
