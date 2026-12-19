import type {Metadata} from "next"; import "./globals.css";
import {CartProvider} from "@/components/cart"; import {Header,Footer,Reveal,WhatsAppFloat} from "@/components/ui"; import {SITE} from "@/lib/site";
export const metadata:Metadata={metadataBase:new URL(SITE.url),title:{default:"AL HILAL ORGANIC FOOD — Khalis Shahad, Desi Ghee, Panjiri | Jhang",template:"%s | AL HILAL ORGANIC FOOD"},
description:"Chhoti Makhi Shahad, Pure Desi Ghee, Dry Fruits Honey, Shahi Panjiri aur Shilajit. Free delivery all Pakistan, Cash on Delivery, money-back guarantee. Paradise City, Jhang.",
openGraph:{title:"AL HILAL ORGANIC FOOD",description:"Purity – Honesty – Quality. Free delivery + COD all Pakistan.",images:["/images/hero-honey-ghee.jpg"],type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){
 const schema={"@context":"https://schema.org","@type":"Organization",name:SITE.name,slogan:SITE.tagline,telephone:"+92-315-6029187",address:{"@type":"PostalAddress",addressLocality:"Jhang",addressRegion:"Punjab",addressCountry:"PK",streetAddress:"Paradise City"},sameAs:[SITE.instagram,SITE.tiktok]};
 return <html lang="en"><body><script dangerouslySetInnerHTML={{__html:"if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-anim');setTimeout(function(){if(!window.__ahGsap)document.documentElement.classList.add('anim-fallback')},3500)}"}}/><CartProvider><Header/><main>{children}</main><Footer/><WhatsAppFloat/><Reveal/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/></CartProvider></body></html>;}
