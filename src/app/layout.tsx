import type {Metadata} from "next"; import "./globals.css";
import {CartProvider} from "@/components/cart"; import {Header,Footer,Reveal,WhatsAppFloat} from "@/components/ui"; import {SITE} from "@/lib/site";
import {getStoreSettings} from "@/lib/db";
export const dynamic="force-dynamic";
export const metadata:Metadata={metadataBase:new URL(SITE.url),title:{default:"PashaFood.pk — Khalis Shahad, Desi Ghee, Shahi Panjiri | Jhang",template:"%s | PashaFood.pk"},
description:"Small Bee Honey, Big Bee Honey, Pure Desi Ghee, Fresh Butter, Nuts Honey, Alsi Balls, Shahi Panjiri aur Pure Shilajit. Free delivery all Pakistan, Cash on Delivery, money-back guarantee. Paradise City, Jhang.",
openGraph:{title:"PashaFood.pk",description:"Pure – Natural – Premium. Free delivery + COD all Pakistan.",images:["/images/pure-honey.jpg"],type:"website"}};
const THEME_SCRIPT="try{var t=localStorage.getItem('pf_theme');if(t==='dark'||(!t&&matchMedia('(prefers-color-scheme: dark)').matches))document.documentElement.classList.add('dark')}catch(e){}";
const ANIM_SCRIPT="if(!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('js-anim');setTimeout(function(){if(!window.__ahGsap)document.documentElement.classList.add('anim-fallback')},3500);setInterval(function(){var vh=innerHeight;document.querySelectorAll('.reveal,.ah-mask').forEach(function(el){if(el.classList.contains('ah-in'))return;var r=el.getBoundingClientRect();if(r.bottom<0||(!window.__ahGsap&&r.top<vh))el.classList.add('ah-in','ah-css-in')})},1200)}";
export default function RootLayout({children}:{children:React.ReactNode}){
 const schema={"@context":"https://schema.org","@type":"Organization",name:SITE.name,slogan:SITE.tagline,telephone:"+92-317-4262273",address:{"@type":"PostalAddress",addressLocality:"Jhang",addressRegion:"Punjab",addressCountry:"PK",streetAddress:"Paradise City"},sameAs:[SITE.instagram,SITE.facebook]};
 let wa=SITE.wa; try{wa=getStoreSettings().whatsappNumber||SITE.wa;}catch{}
 return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:THEME_SCRIPT}}/></head><body><script dangerouslySetInnerHTML={{__html:ANIM_SCRIPT}}/><CartProvider><Header/><main>{children}</main><Footer/><WhatsAppFloat waNumber={wa}/><Reveal/>
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/></CartProvider></body></html>;}
