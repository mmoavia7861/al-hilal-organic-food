export const SITE={name:"PashaFood.pk",tagline:"Pure – Natural – Premium",phone:"0317-4262273",wa:"923174262273",address:"Paradise City, Jhang, Punjab, Pakistan",instagram:"https://www.instagram.com/pashafood.pk",facebook:"https://www.facebook.com/share/1Fxt47FYiW/",url:process.env.NEXT_PUBLIC_SITE_URL||"http://localhost:3100"};
export const waLink=(msg:string)=>`https://wa.me/${SITE.wa}?text=${encodeURIComponent(msg)}`;
export const GOOGLE_REVIEWS_FALLBACK="https://www.google.com/search?q="+encodeURIComponent("PashaFood.pk Jhang");
