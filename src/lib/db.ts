import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";
export type Variant = { label: string; price: number };
export type Product = { id:number; slug:string; name:string; urduName:string; category:string; shortDesc:string; description:string; image:string; gallery:string[]; variants:Variant[]; active:number; sort:number };
export type Order = { id:string; customerName:string; phone:string; address:string; city:string; note:string|null; total:number; status:string; createdAt:string; items:{productName:string;variantLabel:string;unitPrice:number;qty:number}[] };
const dir = path.join(process.cwd(), "prisma"); fs.mkdirSync(dir,{recursive:true});
const db = new DatabaseSync(path.join(dir,"dev.db"));
db.exec("PRAGMA journal_mode=WAL; PRAGMA busy_timeout=8000;");
db.exec(`CREATE TABLE IF NOT EXISTS Product(id INTEGER PRIMARY KEY AUTOINCREMENT,slug TEXT UNIQUE,name TEXT,urduName TEXT,category TEXT,shortDesc TEXT,description TEXT,image TEXT,gallery TEXT,variants TEXT,active INTEGER DEFAULT 1,sort INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS "Order"(id TEXT PRIMARY KEY,customerName TEXT,phone TEXT,address TEXT,city TEXT,note TEXT,total INTEGER,status TEXT DEFAULT 'Pending',createdAt TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS OrderItem(id INTEGER PRIMARY KEY AUTOINCREMENT,orderId TEXT,productName TEXT,variantLabel TEXT,unitPrice INTEGER,qty INTEGER);
CREATE TABLE IF NOT EXISTS Setting(key TEXT PRIMARY KEY,value TEXT);
CREATE TABLE IF NOT EXISTS Admin(id INTEGER PRIMARY KEY AUTOINCREMENT,passwordHash TEXT,createdAt TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS Review(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,city TEXT,productSlug TEXT,productName TEXT,rating INTEGER,text TEXT,status TEXT DEFAULT 'Pending',createdAt TEXT DEFAULT CURRENT_TIMESTAMP);`);
const SEED: Omit<Product,"id"|"active">[] = [
 {slug:"pure-honey",name:"Pure Honey",urduName:"خالص شہد",category:"Honey",shortDesc:"100% natural aur raw khalis shahad.",description:"PashaFood Pure Honey 100% natural aur raw hai — koi added sugar nahi, koi milawat nahi. Money-back guarantee ke saath, taake aap be-fikar ho kar try karein.",image:"/images/pure-honey.jpg",gallery:["/images/premium-honey-nuts.jpg","/images/logo.jpg"],variants:[{label:"500g",price:2000},{label:"1 kg",price:4000}],sort:1},
 {slug:"desi-ghee",name:"Desi Ghee",urduName:"خالص دیسی گھی",category:"Desi Ghee",shortDesc:"A2 Bilona, danedar, slow cooked desi ghee.",description:"PashaFood Desi Ghee — A2 Bilona, danedar aur slow cooked, bilkul ghar jaisa zaiqa. Roti, paratha, daal ya mithaas, har khane mein asli desi khushboo. No preservatives. Wholesale aur retail dono available hain.",image:"/images/desi-ghee.jpg",gallery:["/images/white-makhan-butter.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1500},{label:"1 kg",price:3000}],sort:2},
 {slug:"premium-honey-nuts",name:"Premium Honey Nuts",urduName:"شہد میں خشک میوہ جات",category:"Honey",shortDesc:"Badam aur mixed nuts, khalis shahad mein.",description:"Premium Honey Nuts mein badam aur mixed nuts khalis shahad mein hain. Nashtay mein, doodh ke saath ya seedha chammach — taqat aur zaiqa aik saath. 100% natural.",image:"/images/premium-honey-nuts.jpg",gallery:["/images/pure-honey.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1500},{label:"1 kg",price:3000}],sort:3},
 {slug:"panjeeri",name:"Panjeeri",urduName:"پنجیری",category:"Panjeeri",shortDesc:"Nuts, seeds, desi ghee aur dates — fresh, homemade.",description:"PashaFood Panjeeri nuts, seeds, desi ghee aur dates se tayyar hoti hai — fresh, homemade, made to order. No preservatives. Sardiyon ki khaas saugaat, poore khandan ke liye.",image:"/images/panjeeri.jpg",gallery:["/images/desi-ghee.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1500},{label:"1 kg",price:3000}],sort:4},
 {slug:"white-makhan-butter",name:"White Makhan Butter",urduName:"سفید مکھن",category:"Desi Ghee",shortDesc:"Traditional Bilona method — soft, creamy, pure.",description:"White Makhan Butter traditional Bilona method se tayyar — soft, creamy aur pure. No added colour, no preservatives. Farm fresh, home delivery available.",image:"/images/white-makhan-butter.jpg",gallery:["/images/desi-ghee.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1500},{label:"1 kg",price:3000}],sort:5},
 {slug:"shilajit",name:"Shilajit (Salajeet)",urduName:"شلاجیت",category:"Shilajit",shortDesc:"Pure Himalayan resin, 20g pack.",description:"PashaFood Shilajit (Salajeet) pure Himalayan natural resin hai, 20g pack mein. Thodi miqdar garam doodh ya pani ke saath lein. Kisi bhi medical maslay mein pehle doctor se mashwara karein.",image:"/images/shilajit.jpg",gallery:["/images/logo.jpg"],variants:[{label:"20g",price:2000}],sort:6},
];
if (!db.prepare("SELECT slug FROM Product WHERE slug=?").get("pure-honey")){ db.exec("DELETE FROM Product");
 const ins=db.prepare("INSERT INTO Product(slug,name,urduName,category,shortDesc,description,image,gallery,variants,active,sort) VALUES(?,?,?,?,?,?,?,?,?,1,?)");
 for(const p of SEED) ins.run(p.slug,p.name,p.urduName,p.category,p.shortDesc,p.description,p.image,JSON.stringify(p.gallery),JSON.stringify(p.variants),p.sort);
}
const mapP=(r:any):Product=>({...r,gallery:JSON.parse(r.gallery),variants:JSON.parse(r.variants)});
export const getProducts=():Product[]=> (db.prepare("SELECT * FROM Product WHERE active=1 ORDER BY sort").all() as any[]).map(mapP);
export const getAllProducts=():Product[]=> (db.prepare("SELECT * FROM Product ORDER BY sort").all() as any[]).map(mapP);
export const getProduct=(slug:string):Product|null=>{const r=db.prepare("SELECT * FROM Product WHERE slug=?").get(slug) as any; return r?mapP(r):null;};
export function saveProduct(p:any){ if(p.id) db.prepare("UPDATE Product SET name=?,urduName=?,category=?,shortDesc=?,description=?,image=?,variants=?,active=? WHERE id=?").run(p.name,p.urduName,p.category,p.shortDesc,p.description,p.image,JSON.stringify(p.variants),p.active?1:0,p.id);
 else db.prepare("INSERT INTO Product(slug,name,urduName,category,shortDesc,description,image,gallery,variants,active,sort) VALUES(?,?,?,?,?,?,?,?,?,1,99)").run(p.slug,p.name,p.urduName,p.category,p.shortDesc,p.description,p.image,"[]",JSON.stringify(p.variants)); }
export const deleteProduct=(id:number)=>db.prepare("DELETE FROM Product WHERE id=?").run(id);
export function createOrder(o:{customerName:string;phone:string;address:string;city:string;note?:string;items:{slug:string;variantLabel:string;qty:number}[]}){
 let total=0; const lines:any[]=[];
 for(const it of o.items){ const p=getProduct(it.slug); if(!p||!p.active) throw new Error("Product not available: "+it.slug);
  const v=p.variants.find(v=>v.label===it.variantLabel); if(!v) throw new Error("Size not available");
  const qty=Math.max(1,Math.min(50,it.qty|0)); total+=v.price*qty; lines.push({productName:p.name,variantLabel:v.label,unitPrice:v.price,qty}); }
 const id="PF-"+Date.now().toString(36).toUpperCase().slice(-6)+Math.floor(Math.random()*90+10);
 db.prepare('INSERT INTO "Order"(id,customerName,phone,address,city,note,total) VALUES(?,?,?,?,?,?,?)').run(id,o.customerName,o.phone,o.address,o.city,o.note||null,total);
 const ins=db.prepare("INSERT INTO OrderItem(orderId,productName,variantLabel,unitPrice,qty) VALUES(?,?,?,?,?)");
 for(const l of lines) ins.run(id,l.productName,l.variantLabel,l.unitPrice,l.qty);
 return {id,total,lines};
}
const withItems=(r:any):Order=>({...r,items:db.prepare("SELECT productName,variantLabel,unitPrice,qty FROM OrderItem WHERE orderId=?").all(r.id) as any[]});
export const getOrders=():Order[]=> (db.prepare('SELECT * FROM "Order" ORDER BY createdAt DESC').all() as any[]).map(withItems);
export const trackOrder=(id:string,phone:string):Order|null=>{const r=db.prepare('SELECT * FROM "Order" WHERE id=? AND phone=?').get(id.trim().toUpperCase(),phone.trim()) as any; return r?withItems(r):null;};
export const setOrderStatus=(id:string,status:string)=>db.prepare('UPDATE "Order" SET status=? WHERE id=?').run(status,id);
export const getSetting=(k:string,d="")=>{const r=db.prepare("SELECT value FROM Setting WHERE key=?").get(k) as any; return r?r.value:d;};
export const setSetting=(k:string,v:string)=>db.prepare("INSERT INTO Setting(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(k,v);
export const adminExists=()=> ((db.prepare("SELECT COUNT(*) c FROM Admin").get() as any).c>0);
export const getAdminHash=()=> (db.prepare("SELECT passwordHash FROM Admin LIMIT 1").get() as any)?.passwordHash as string|undefined;
export const createAdmin=(hash:string)=>db.prepare("INSERT INTO Admin(passwordHash) VALUES(?)").run(hash);
export const rs=(n:number)=>"Rs "+n.toLocaleString("en-PK");

export type Review = { id:number; name:string; city:string; productSlug:string; productName:string; rating:number; text:string; status:string; createdAt:string };
const plain=(rows:any[]):Review[]=>rows.map(r=>({...r}));
export const getApprovedReviews=(productSlug?:string):Review[]=> plain(productSlug
 ? db.prepare("SELECT * FROM Review WHERE status='Approved' AND productSlug=? ORDER BY createdAt DESC").all(productSlug)
 : db.prepare("SELECT * FROM Review WHERE status='Approved' ORDER BY createdAt DESC").all());
export const getAllReviews=():Review[]=> plain(db.prepare("SELECT * FROM Review ORDER BY createdAt DESC").all());
export function createReview(r:{name:string;city:string;productSlug:string;rating:number;text:string}){
 const p=r.productSlug?getProduct(r.productSlug):null;
 if(r.productSlug&&!p) throw new Error("Product not available");
 const info=db.prepare("INSERT INTO Review(name,city,productSlug,productName,rating,text,status) VALUES(?,?,?,?,?,?,'Pending')")
  .run(r.name,r.city,r.productSlug||"",p?p.name:"PashaFood.pk",r.rating,r.text);
 return Number(info.lastInsertRowid);
}
export const setReviewStatus=(id:number,status:string)=>db.prepare("UPDATE Review SET status=? WHERE id=?").run(status,id);
export const deleteReview=(id:number)=>db.prepare("DELETE FROM Review WHERE id=?").run(id);
