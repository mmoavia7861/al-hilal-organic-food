export const SITE={name:"AL HILAL ORGANIC FOOD",tagline:"Purity – Honesty – Quality",phone:"0315-6029187",wa:"923156029187",address:"Paradise City, Jhang, Punjab, Pakistan",instagram:"https://www.instagram.com/usamakhan044930",tiktok:"https://www.tiktok.com/@usama.usama21",url:process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3100"};
export const waLink=(msg:string)=>`https://wa.me/${SITE.wa}?text=${encodeURIComponent(msg)}`;
export const GOOGLE_REVIEWS_FALLBACK="https://www.google.com/search?q="+encodeURIComponent("AL HILAL ORGANIC FOOD Jhang");
