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
 {slug:"chhoti-makhi-shahad",name:"Chhoti Makhi Shahad",urduName:"چھوٹی مکھی کا شہد",category:"Honey",shortDesc:"Chhoti makhi ka khalis shahad — Purity, Honesty, Quality.",description:"Hamara Chhoti Makhi Shahad chhattay se seedha jar tak aata hai. Koi milawat nahi, koi shortcut nahi — bas khalis shahad, jaisa label par likha hai: we never compromise on quality or quantity. Money-back guarantee ke saath, taake aap be-fikar ho kar try karein.",image:"/images/hero-honey-ghee.jpg",gallery:["/images/honey-jars.jpg","/images/honeycomb.jpg","/images/honeycomb-bowl.jpg"],variants:[{label:"½ kg",price:2000},{label:"1 kg",price:4000}],sort:1},
 {slug:"desi-ghee",name:"Pure Natural Desi Ghee",urduName:"خالص دیسی گھی",category:"Desi Ghee",shortDesc:"Khalis makhan wala, danedar desi ghee.",description:"Pure Natural Desi Ghee — khalis makhan wala aur danedar, bilkul ghar jaisa. Roti, paratha, daal ya mithaas, har khane mein asli desi zaiqa. Wholesale aur retail dono available hain.",image:"/images/ghee-label.jpg",gallery:["/images/ghee-jar.jpg","/images/ghee-pots.jpg","/images/hero-honey-ghee.jpg"],variants:[{label:"½ kg",price:1500},{label:"1 kg",price:3000}],sort:2},
 {slug:"dry-fruits-honey",name:"Dry Fruits Honey",urduName:"ڈرائی فروٹس شہد",category:"Honey",shortDesc:"Badam, akhrot, pista aur beej — khalis shahad mein.",description:"Dry Fruits Honey mein badam, akhrot, pista aur beej khalis shahad mein bhigoye jate hain. Nashtay mein, doodh ke saath ya seedha chammach — taqat aur zaiqa aik saath.",image:"/images/dry-fruits-honey.jpg",gallery:["/images/honey-jars.jpg","/images/stock-jars.jpg"],variants:[{label:"½ kg",price:1500},{label:"1 kg",price:3000}],sort:3},
 {slug:"shahi-panjiri",name:"Shahi Special Panjiri",urduName:"شاہی اسپیشل پنجیری",category:"Panjiri",shortDesc:"23 ajza aur dry fruits se tayyar shahi panjiri.",description:"Shahi Special Panjiri 23 ajza aur dry fruits se tayyar ki jati hai — desi ghee ki khushboo aur dry fruits ki taqat har niwalay mein. Sardiyon ki khaas saugaat, poore khandan ke liye.",image:"/images/panjiri.jpg",gallery:["/images/ghee-pots.jpg","/images/stock-rows.jpg"],variants:[{label:"½ kg",price:1500},{label:"1 kg",price:3000}],sort:4},
 {slug:"shilajit",name:"Shilajit",urduName:"شلاجیت",category:"Shilajit",shortDesc:"Khalis shilajit, 10 gram pack.",description:"Khalis Shilajit chhotay pack mein, taake aap asani se rozana routine mein shamil kar saken. Thodi miqdar garam doodh ya pani ke saath lein. Kisi bhi medical maslay mein pehle doctor se mashwara karein.",image:"/images/shilajit.jpg",gallery:["/images/stock-rows.jpg"],variants:[{label:"10 gram",price:1000}],sort:5},
];
if ((db.prepare("SELECT COUNT(*) c FROM Product").get() as any).c===0){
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
 const id="AH-"+Date.now().toString(36).toUpperCase().slice(-6)+Math.floor(Math.random()*90+10);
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
  .run(r.name,r.city,r.productSlug||"",p?p.name:"AL HILAL ORGANIC FOOD",r.rating,r.text);
 return Number(info.lastInsertRowid);
}
export const setReviewStatus=(id:number,status:string)=>db.prepare("UPDATE Review SET status=? WHERE id=?").run(status,id);
export const deleteReview=(id:number)=>db.prepare("DELETE FROM Review WHERE id=?").run(id);
