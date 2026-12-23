import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import fs from "node:fs";
export type Variant = { label: string; price: number };
export type Product = { id:number; slug:string; name:string; urduName:string; category:string; shortDesc:string; description:string; image:string; gallery:string[]; variants:Variant[]; active:number; sort:number; stock:number };
export type Order = { id:string; customerName:string; phone:string; address:string; city:string; note:string|null; total:number; subtotal:number; discount:number; deliveryCharge:number; promoCode:string|null; status:string; createdAt:string; items:{productName:string;variantLabel:string;unitPrice:number;qty:number}[] };
const dir = path.join(process.cwd(), "prisma"); fs.mkdirSync(dir,{recursive:true});
const db = new DatabaseSync(path.join(dir,"dev.db"));
db.exec("PRAGMA journal_mode=WAL; PRAGMA busy_timeout=8000;");
db.exec(`CREATE TABLE IF NOT EXISTS Product(id INTEGER PRIMARY KEY AUTOINCREMENT,slug TEXT UNIQUE,name TEXT,urduName TEXT,category TEXT,shortDesc TEXT,description TEXT,image TEXT,gallery TEXT,variants TEXT,active INTEGER DEFAULT 1,sort INTEGER DEFAULT 0);
CREATE TABLE IF NOT EXISTS "Order"(id TEXT PRIMARY KEY,customerName TEXT,phone TEXT,address TEXT,city TEXT,note TEXT,total INTEGER,status TEXT DEFAULT 'Pending',createdAt TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS OrderItem(id INTEGER PRIMARY KEY AUTOINCREMENT,orderId TEXT,productName TEXT,variantLabel TEXT,unitPrice INTEGER,qty INTEGER);
CREATE TABLE IF NOT EXISTS Setting(key TEXT PRIMARY KEY,value TEXT);
CREATE TABLE IF NOT EXISTS Admin(id INTEGER PRIMARY KEY AUTOINCREMENT,passwordHash TEXT,createdAt TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS Review(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,city TEXT,productSlug TEXT,productName TEXT,rating INTEGER,text TEXT,status TEXT DEFAULT 'Pending',createdAt TEXT DEFAULT CURRENT_TIMESTAMP);`);
// --- Feature-pack migrations (safe on existing DBs) ---
const _cols=(t:string)=>(db.prepare(`PRAGMA table_info("${t}")`).all() as any[]).map(r=>r.name);
const _addCol=(t:string,c:string,def:string)=>{if(!_cols(t).includes(c))db.exec(`ALTER TABLE "${t}" ADD COLUMN ${c} ${def}`);};
// Operational default stock = 100 per product (admin can edit per product).
_addCol("Product","stock","INTEGER DEFAULT 100");
db.exec("UPDATE Product SET stock=100 WHERE stock IS NULL");
_addCol("Order","subtotal","INTEGER DEFAULT 0"); _addCol("Order","discount","INTEGER DEFAULT 0");
_addCol("Order","deliveryCharge","INTEGER DEFAULT 0"); _addCol("Order","promoCode","TEXT");
db.exec(`CREATE TABLE IF NOT EXISTS Customer(id INTEGER PRIMARY KEY AUTOINCREMENT,name TEXT,phone TEXT,city TEXT,address TEXT,note TEXT,blocked INTEGER DEFAULT 0,createdAt TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS BlogPost(id INTEGER PRIMARY KEY AUTOINCREMENT,slug TEXT UNIQUE,title TEXT,excerpt TEXT,body TEXT,image TEXT,tags TEXT,status TEXT DEFAULT 'Draft',publishAt TEXT,createdAt TEXT DEFAULT CURRENT_TIMESTAMP,updatedAt TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS PromoCode(id INTEGER PRIMARY KEY AUTOINCREMENT,code TEXT UNIQUE,type TEXT DEFAULT 'percent',value INTEGER DEFAULT 0,minOrder INTEGER DEFAULT 0,expiry TEXT,usageLimit INTEGER DEFAULT 0,usedCount INTEGER DEFAULT 0,active INTEGER DEFAULT 1,createdAt TEXT DEFAULT CURRENT_TIMESTAMP);`);

const SEED: Omit<Product,"id"|"active"|"stock">[] = [
 {slug:"small-bee-honey",name:"Small Bee Honey (Export Quality)",urduName:"چھوٹی مکھی کا شہد",category:"Honey",shortDesc:"Chhoti makhi ka khalis shahad, export quality.",description:"PashaFood Small Bee Honey (Export Quality) 100% natural aur raw hai — koi added sugar nahi, koi milawat nahi. Money-back guarantee ke saath, taake aap be-fikar ho kar try karein.",image:"/images/pure-honey.jpg",gallery:["/images/big-bee-honey.jpg","/images/logo.jpg"],variants:[{label:"500g",price:2000},{label:"1 kg",price:4000}],sort:1},
 {slug:"big-bee-honey",name:"Big Bee Honey",urduName:"بڑی مکھی کا شہد",category:"Honey",shortDesc:"Bari makhi ka khalis shahad, rozana istemal ke liye.",description:"PashaFood Big Bee Honey khalis aur natural hai — chai, nashtay aur rozana mithaas ke liye behtareen. Koi added sugar nahi. Money-back guarantee ke saath.",image:"/images/big-bee-honey.jpg",gallery:["/images/pure-honey.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1300},{label:"1 kg",price:2600}],sort:2},
 {slug:"desi-ghee",name:"Pure Desi Ghee (Made from Butter)",urduName:"خالص دیسی گھی",category:"Desi Ghee",shortDesc:"Makhan se tayyar, danedar, slow cooked desi ghee.",description:"PashaFood Pure Desi Ghee makhan se tayyar — danedar aur slow cooked, bilkul ghar jaisa zaiqa. Roti, paratha, daal ya mithaas, har khane mein asli desi khushboo. No preservatives. Wholesale aur retail dono available hain.",image:"/images/desi-ghee.jpg",gallery:["/images/white-makhan-butter.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1500},{label:"1 kg",price:3000}],sort:3},
 {slug:"shilajit",name:"Pure Shilajit",urduName:"شلاجیت",category:"Shilajit",shortDesc:"Pure Himalayan resin, 10g pack.",description:"PashaFood Pure Shilajit (Salajeet) pure Himalayan natural resin hai, 10g pack mein. Thodi miqdar garam doodh ya pani ke saath lein. Kisi bhi medical maslay mein pehle doctor se mashwara karein.",image:"/images/shilajit.jpg",gallery:["/images/logo.jpg"],variants:[{label:"10g",price:1000}],sort:4},
 {slug:"fresh-butter",name:"Fresh Butter",urduName:"تازہ مکھن",category:"Desi Ghee",shortDesc:"Traditional Bilona method — soft, creamy, pure.",description:"PashaFood Fresh Butter traditional Bilona method se tayyar — soft, creamy aur pure. No added colour, no preservatives. Farm fresh, home delivery available.",image:"/images/white-makhan-butter.jpg",gallery:["/images/desi-ghee.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1250},{label:"1 kg",price:2500}],sort:5},
 {slug:"nuts-honey",name:"Nuts Honey (Made with Small Bee Honey)",urduName:"شہد میں خشک میوہ جات",category:"Honey",shortDesc:"Badam aur mixed nuts, chhoti makhi ke shahad mein.",description:"Nuts Honey mein badam aur mixed nuts chhoti makhi ke khalis shahad mein hain. Nashtay mein, doodh ke saath ya seedha chammach — taqat aur zaiqa aik saath. 100% natural.",image:"/images/premium-honey-nuts.jpg",gallery:["/images/pure-honey.jpg","/images/logo.jpg"],variants:[{label:"500g",price:2100},{label:"1 kg",price:4200}],sort:6},
 {slug:"alsi-balls",name:"Alsi Balls (Flaxseed Energy Balls)",urduName:"السی کے لڈو",category:"Panjiri",shortDesc:"Alsi (flaxseed) energy balls, sardiyon ki khaas mithaas.",description:"PashaFood Alsi Balls alsi (flaxseed) aur til se tayyar energy balls hain — chai ke saath ya nashtay mein, sardiyon ki mazaydaar aur taqat-bhari mithaas. Fresh tayyar, no preservatives.",image:"/images/alsi-balls.jpg",gallery:["/images/panjeeri.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1250},{label:"1 kg",price:2500}],sort:7},
 {slug:"shahi-panjiri",name:"Shahi Panjiri",urduName:"شاہی پنجیری",category:"Panjiri",shortDesc:"Nuts, seeds, desi ghee aur dates — fresh, homemade.",description:"PashaFood Shahi Panjiri nuts, seeds, desi ghee aur dates se tayyar hoti hai — fresh, homemade, made to order. No preservatives. Sardiyon ki khaas saugaat, poore khandan ke liye.",image:"/images/panjeeri.jpg",gallery:["/images/desi-ghee.jpg","/images/logo.jpg"],variants:[{label:"500g",price:1650},{label:"1 kg",price:3300}],sort:8},
];
// Retail catalogue 2026-12-23 (Moavia poster, retail prices only). Seed-version
// bump reseeds products once so old names/prices do not linger in existing DBs.
const SEED_VERSION="retail-2026-12-23c";
const _seedVer=(db.prepare("SELECT value FROM Setting WHERE key='seedVersion'").get() as any)?.value;
if (_seedVer!==SEED_VERSION){ db.exec("DELETE FROM Product");
 const ins=db.prepare("INSERT INTO Product(slug,name,urduName,category,shortDesc,description,image,gallery,variants,active,sort,stock) VALUES(?,?,?,?,?,?,?,?,?,1,?,100)");
 for(const p of SEED) ins.run(p.slug,p.name,p.urduName,p.category,p.shortDesc,p.description,p.image,JSON.stringify(p.gallery),JSON.stringify(p.variants),p.sort);
 db.prepare("INSERT INTO Setting(key,value) VALUES('seedVersion',?) ON CONFLICT(key) DO UPDATE SET value=excluded.value").run(SEED_VERSION);
 db.exec("UPDATE BlogPost SET body=REPLACE(REPLACE(body,'PashaFood.pk ka Pure Honey','PashaFood.pk ka Small Bee Honey'),'PashaFood.pk ki Panjeeri','PashaFood.pk ki Shahi Panjiri')");
}
const mapP=(r:any):Product=>({...r,stock:r.stock??100,gallery:JSON.parse(r.gallery||"[]"),variants:JSON.parse(r.variants||"[]")});
export const getProducts=():Product[]=> (db.prepare("SELECT * FROM Product WHERE active=1 ORDER BY sort").all() as any[]).map(mapP);
export const getAllProducts=():Product[]=> (db.prepare("SELECT * FROM Product ORDER BY sort").all() as any[]).map(mapP);
const SLUG_ALIASES:Record<string,string>={"pure-honey":"small-bee-honey","premium-honey-nuts":"nuts-honey","white-makhan-butter":"fresh-butter","panjeeri":"shahi-panjiri"};
export const getProduct=(slug:string):Product|null=>{const r=db.prepare("SELECT * FROM Product WHERE slug=?").get(SLUG_ALIASES[slug]||slug) as any; return r?mapP(r):null;};
export function saveProduct(p:any){
 const slug=String(p.slug||p.name||"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
 if(!slug) throw new Error("Slug required");
 const gallery=Array.isArray(p.gallery)?p.gallery.filter(Boolean):[];
 const stock=Math.max(0,Math.floor(Number(p.stock??100))||0);
 try{
  if(p.id) db.prepare("UPDATE Product SET slug=?,name=?,urduName=?,category=?,shortDesc=?,description=?,image=?,gallery=?,variants=?,active=?,stock=? WHERE id=?")
   .run(slug,p.name,p.urduName||"",p.category||"",p.shortDesc||"",p.description||"",p.image||"",JSON.stringify(gallery),JSON.stringify(p.variants),p.active?1:0,stock,p.id);
  else db.prepare("INSERT INTO Product(slug,name,urduName,category,shortDesc,description,image,gallery,variants,active,sort,stock) VALUES(?,?,?,?,?,?,?,?,?,?,99,?)")
   .run(slug,p.name,p.urduName||"",p.category||"",p.shortDesc||"",p.description||"",p.image||"",JSON.stringify(gallery),JSON.stringify(p.variants),p.active===0?0:1,stock);
 }catch(e:any){ if(String(e.message).includes("UNIQUE")) throw new Error("Ye slug pehle se istemal mein hai: "+slug); throw e; }
 return slug;
}

export const deleteProduct=(id:number)=>db.prepare("DELETE FROM Product WHERE id=?").run(id);
export function createOrder(o:{customerName:string;phone:string;address:string;city:string;note?:string;promoCode?:string;items:{slug:string;variantLabel:string;qty:number}[]}){
 if(isPhoneBlocked(o.phone)) throw new Error("Orders cannot be placed from this number. Please contact us on WhatsApp.");
 const settings=getStoreSettings();
 if(!settings.codEnabled) throw new Error("Cash on Delivery is currently unavailable. Please order via WhatsApp.");
 let subtotal=0; const lines:any[]=[]; const stockUse=new Map<number,number>();
 for(const it of o.items){ const p=getProduct(it.slug); if(!p||!p.active) throw new Error("Product not available: "+it.slug);
  const v=p.variants.find(v=>v.label===it.variantLabel); if(!v) throw new Error("Size not available");
  const qty=Math.max(1,Math.min(50,it.qty|0));
  const used=(stockUse.get(p.id)||0)+qty;
  if(used>p.stock) throw new Error(p.name+" is low in stock (only "+p.stock+" left). Please contact us on WhatsApp.");
  stockUse.set(p.id,used);
  subtotal+=v.price*qty; lines.push({productName:p.name,variantLabel:v.label,unitPrice:v.price,qty}); }
 let discount=0; let promoCode:string|null=null;
 if(o.promoCode&&String(o.promoCode).trim()){
   const v=validatePromo(String(o.promoCode),subtotal);
   if(!v.ok) throw new Error(v.error);
   discount=v.discount; promoCode=v.code;
 }
 const deliveryCharge=(settings.deliveryCharge>0 && !(settings.freeDeliveryThreshold>0 && subtotal>=settings.freeDeliveryThreshold))?settings.deliveryCharge:0;
 const total=Math.max(0,subtotal-discount+deliveryCharge);
 const id="PF-"+Date.now().toString(36).toUpperCase().slice(-6)+Math.floor(Math.random()*90+10);
 db.exec("BEGIN");
 try{
  db.prepare('INSERT INTO "Order"(id,customerName,phone,address,city,note,total,subtotal,discount,deliveryCharge,promoCode) VALUES(?,?,?,?,?,?,?,?,?,?,?)')
   .run(id,o.customerName,o.phone,o.address,o.city,o.note||null,total,subtotal,discount,deliveryCharge,promoCode);
  const ins=db.prepare("INSERT INTO OrderItem(orderId,productName,variantLabel,unitPrice,qty) VALUES(?,?,?,?,?)");
  for(const l of lines) ins.run(id,l.productName,l.variantLabel,l.unitPrice,l.qty);
  for(const [pid,qty] of stockUse) db.prepare("UPDATE Product SET stock=MAX(0,stock-?) WHERE id=?").run(qty,pid);
  if(promoCode) db.prepare("UPDATE PromoCode SET usedCount=usedCount+1 WHERE code=?").run(promoCode);
  // Auto-add / refresh the customer in People.
  const existing=getCustomers().find(c=>normalizePhone(c.phone)===normalizePhone(o.phone));
  if(existing) db.prepare("UPDATE Customer SET name=?,city=?,address=? WHERE id=?").run(o.customerName,o.city,o.address,existing.id);
  else db.prepare("INSERT INTO Customer(name,phone,city,address) VALUES(?,?,?,?)").run(o.customerName,o.phone,o.city,o.address);
  db.exec("COMMIT");
 }catch(e){ db.exec("ROLLBACK"); throw e; }
 return {id,total,subtotal,discount,deliveryCharge,promoCode,lines};
}

const withItems=(r:any):Order=>({...r,items:db.prepare("SELECT productName,variantLabel,unitPrice,qty FROM OrderItem WHERE orderId=?").all(r.id) as any[]});
export const getOrders=():Order[]=> (db.prepare('SELECT * FROM "Order" ORDER BY createdAt DESC').all() as any[]).map(withItems);
const normPhone=(p:string)=>{let d=String(p||"").replace(/[^0-9]/g,"");if(d.startsWith("0092"))d=d.slice(4);else if(d.startsWith("92")&&d.length===12)d=d.slice(2);return d.slice(-10);};
// Public tracking by Tracking ID only (no phone). Return a masked view:
// no phone/address/note, name reduced to first initial.
export const trackOrder=(id:string):any|null=>{let want=String(id||"").trim().toUpperCase().replace(/\s+/g,"");if(want&&!want.startsWith("PF-"))want="PF-"+want.replace(/^PF/,"");
 const r=db.prepare('SELECT * FROM "Order" WHERE UPPER(id)=?').get(want) as any;
 if(!r)return null;const o=withItems(r);
 const first=String(o.customerName||"").trim().split(/\s+/)[0]||"";
 return {id:o.id,status:o.status,customerName:first?first[0].toUpperCase()+"•••":"",city:o.city,
  createdAt:(o as any).createdAt,total:o.total,subtotal:(o as any).subtotal,discount:(o as any).discount,
  promoCode:(o as any).promoCode,deliveryCharge:(o as any).deliveryCharge,items:o.items};};
export const setOrderStatus=(id:string,status:string)=>db.prepare('UPDATE "Order" SET status=? WHERE id=?').run(status,id);
export function deleteOrder(id:string){db.prepare("DELETE FROM OrderItem WHERE orderId=?").run(id);
 db.prepare('DELETE FROM "Order" WHERE id=?').run(id);}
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

// ================= Store settings =================
export type StoreSettings={whatsappNumber:string;googleReviewsUrl:string;deliveryCharge:number;codEnabled:boolean;freeDeliveryThreshold:number;announcement:string;deliveryNote:string};
export function getStoreSettings():StoreSettings{
 const num=(k:string,d:number)=>{const v=Number(getSetting(k,String(d)));return Number.isFinite(v)&&v>=0?v:d;};
 const wa=getSetting("whatsappNumber","923174262273").replace(/[^0-9]/g,"");
 return {whatsappNumber:wa||"923174262273",googleReviewsUrl:getSetting("googleReviewsUrl",""),
  deliveryCharge:num("deliveryCharge",0),codEnabled:getSetting("codEnabled","1")!=="0",
  freeDeliveryThreshold:num("freeDeliveryThreshold",0),
  announcement:getSetting("announcement","Free Delivery All Pakistan · Cash on Delivery"),
  deliveryNote:getSetting("deliveryNote","Free delivery, COD")};
}
export const deliveryFor=(subtotal:number,s:StoreSettings)=> (s.deliveryCharge>0 && !(s.freeDeliveryThreshold>0&&subtotal>=s.freeDeliveryThreshold))?s.deliveryCharge:0;

// ================= People / customers =================
export const normalizePhone=(p:string)=>{let d=String(p||"").replace(/[^0-9]/g,"");if(d.startsWith("92")&&d.length===12)d="0"+d.slice(2);if(d.startsWith("0092"))d="0"+d.slice(4);return d;};
export type Customer={id:number;name:string;phone:string;city:string;address:string;note:string;blocked:number;createdAt:string};
export const getCustomers=():Customer[]=> (db.prepare("SELECT * FROM Customer ORDER BY createdAt DESC").all() as any[]).map(r=>({...r}));
export function saveCustomer(c:any){
 const vals=[c.name||"",c.phone||"",c.city||"",c.address||"",c.note||"",c.blocked?1:0];
 if(c.id) db.prepare("UPDATE Customer SET name=?,phone=?,city=?,address=?,note=?,blocked=? WHERE id=?").run(...vals,c.id);
 else {const r=db.prepare("INSERT INTO Customer(name,phone,city,address,note,blocked) VALUES(?,?,?,?,?,?)").run(...vals);return Number(r.lastInsertRowid);}
 return c.id;
}
export const deleteCustomer=(id:number)=>db.prepare("DELETE FROM Customer WHERE id=?").run(id);
export function isPhoneBlocked(phone:string){const n=normalizePhone(phone);if(!n)return false;
 return getCustomers().some(c=>c.blocked&&normalizePhone(c.phone)===n);}
export function getOrderCustomers(){
 const rows=db.prepare('SELECT customerName,phone,city,address,total,createdAt,status FROM "Order" ORDER BY createdAt DESC').all() as any[];
 const map=new Map<string,any>();
 for(const r of rows){const k=normalizePhone(r.phone)||r.phone;const cur=map.get(k);
  if(!cur)map.set(k,{name:r.customerName,phone:r.phone,city:r.city,address:r.address,orders:1,totalSpent:r.status==="Cancelled"?0:r.total,lastOrder:r.createdAt});
  else{cur.orders++;if(r.status!=="Cancelled")cur.totalSpent+=r.total;}}
 return [...map.values()].sort((a,b)=>String(b.lastOrder).localeCompare(String(a.lastOrder)));
}
export const getAdmins=()=> (db.prepare("SELECT id,createdAt FROM Admin ORDER BY id").all() as any[]).map(r=>({...r}));
export function deleteAdmin(id:number){const c=(db.prepare("SELECT COUNT(*) c FROM Admin").get() as any).c;
 if(c<=1)throw new Error("Last admin cannot be deleted.");db.prepare("DELETE FROM Admin WHERE id=?").run(id);}

// ================= Blog =================
export type BlogPost={id:number;slug:string;title:string;excerpt:string;body:string;image:string;tags:string;status:string;publishAt:string|null;createdAt:string;updatedAt:string;author?:string};
const mapB=(r:any):BlogPost=>({...r,author:"PashaFood.pk Team"});
export const slugify=(t:string)=>String(t||"").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export function getPublishedPosts():BlogPost[]{
 const now=new Date().toISOString();
 return (db.prepare("SELECT * FROM BlogPost WHERE status='Published' AND (publishAt IS NULL OR publishAt='' OR publishAt<=?) ORDER BY COALESCE(NULLIF(publishAt,''),createdAt) DESC").all(now) as any[]).map(mapB);}
export function getPublishedPost(slug:string):BlogPost|null{
 const now=new Date().toISOString();
 const r=db.prepare("SELECT * FROM BlogPost WHERE slug=? AND status='Published' AND (publishAt IS NULL OR publishAt='' OR publishAt<=?)").get(slug,now) as any;
 return r?mapB(r):null;}
export const getAllPosts=():BlogPost[]=> (db.prepare("SELECT * FROM BlogPost ORDER BY createdAt DESC").all() as any[]).map(mapB);
export function saveBlogPost(p:any){
 const slug=slugify(p.slug||p.title); if(!slug)throw new Error("Title/slug required");
 const status=p.status==="Published"?"Published":"Draft";
 const publishAt=p.publishAt?new Date(p.publishAt).toISOString():null;
 if(p.publishAt&&Number.isNaN(Date.parse(p.publishAt)))throw new Error("Publish date theek nahi hai");
 const vals=[slug,p.title||"",p.excerpt||"",p.body||"",p.image||"",p.tags||"",status,publishAt];
 try{
  if(p.id)db.prepare("UPDATE BlogPost SET slug=?,title=?,excerpt=?,body=?,image=?,tags=?,status=?,publishAt=?,updatedAt=CURRENT_TIMESTAMP WHERE id=?").run(...vals,p.id);
  else{const r=db.prepare("INSERT INTO BlogPost(slug,title,excerpt,body,image,tags,status,publishAt) VALUES(?,?,?,?,?,?,?,?)").run(...vals);return {id:Number(r.lastInsertRowid),slug};}
 }catch(e:any){if(String(e.message).includes("UNIQUE"))throw new Error("Ye slug pehle se istemal mein hai: "+slug);throw e;}
 return {id:p.id,slug};
}
export const deleteBlogPost=(id:number)=>db.prepare("DELETE FROM BlogPost WHERE id=?").run(id);
// Seed 3 starter posts only when blog is empty. Softened claims, no medical promises.
if(((db.prepare("SELECT COUNT(*) c FROM BlogPost").get() as any).c)===0){
 const day=(n:number)=>new Date(Date.now()-n*864e5).toISOString();
 const posts=[
  ["khalis-shahad-ke-fayde-aur-istemaal","Khalis Shahad Ke Fayde Aur Rozana Istemaal","Shahad ko nashtay, garam pani aur mithaas mein kaisay istemal karein — aur asli shahad ki pehchan kya hai.","/images/pure-honey.jpg","shahad, honey, natural",2,
   "Khalis shahad sirf mithaas nahi, rozana khane ka aik natural hissa hai. Subah garam (ubaltay nahi) pani ya doodh mein aik chammach, parathay ya toast par, ya chai mein cheeni ki jagah — ye sab asaan tareeqay hain.\n\nAsli shahad ki aik pehchan ye hai ke thanday mausam mein ye jam (crystallise) sakta hai. Ye kharab honay ki nishani nahi, qudrati amal hai. Band jar ko garam pani mein rakhein to shahad dobara patla ho jata hai.\n\nShahad ko band jar mein kamray ke darja-e-hararat par rakhein, seedhi dhoop se door. Note: shahad 1 saal se kam umar bachon ko na dein. Kisi bhi sehat ke maslay mein doctor se mashwara sab se behtar hai — shahad khana hai, dawa nahi.\n\nPashaFood.pk ka Small Bee Honey 100% natural aur raw hai, money-back guarantee ke saath."],
  ["desi-ghee-rozana-khane-mein","Desi Ghee Rozana Khane Mein — Kitna Aur Kaisay","Danedar desi ghee ka zaiqa aur khushboo, aur rozana khane mein munasib miqdar ki asaan rehnumai.","/images/desi-ghee.jpg","desi ghee, khana, cooking",5,
   "Desi ghee ki pehchan us ki khushboo aur danedar banawat hai. Roti par halka sa, daal ke tarkay mein, ya parathay par — thodi si miqdar hi poore khane ka zaiqa badal deti hai.\n\nRozana istemal mein miqdar ka khayal rakhein: aam tor par aik se do chammach din bhar ke khane mein kafi samjha jata hai, lekin har shakhs ki zaroorat mukhtalif hoti hai. Agar doctor ne charbi (fat) kam karne ka kaha ho to un ki hidayat par amal karein.\n\nGhee ko band bartan mein thandi, khushk jagah rakhein. Sardiyon mein ye jam jata hai aur garmiyon mein naram — dono surat mein ye theek hai.\n\nPashaFood.pk ka Desi Ghee A2 Bilona, danedar aur slow cooked hai — bilkul ghar jaisa zaiqa, no preservatives."],
  ["panjeeri-sardiyon-mein","Shahi Panjiri Sardiyon Mein — Ghar Bhar Ke Liye","Nuts, seeds, desi ghee aur dates se bani panjeeri sardiyon mein kyun pasand ki jati hai, aur kaisay khayein.","/images/panjeeri.jpg","panjeeri, sardiyan, dry fruits",8,
   "Sardiyon mein panjeeri har ghar ki pasand hai. Nuts, seeds, desi ghee aur dates se bani ye mithaas nashtay mein doodh ke saath ya chai ke saath bohat mazaydaar lagti hai.\n\nAam tor par rozana chand chammach kafi hote hain — ye taqat-bhari khana hai, is liye miqdar munasib rakhein. Bachon aur buzurgon ko un ki bhook aur doctor ki hidayat ke mutabiq dein.\n\nPanjeeri ko hawa-band dabay mein rakhein taake nuts ki khushboo aur kurkurapan barqarar rahe.\n\nPashaFood.pk ki Shahi Panjiri fresh, homemade aur made to order hoti hai — no preservatives."],
 ];
 const ins=db.prepare("INSERT INTO BlogPost(slug,title,excerpt,image,tags,status,publishAt,body,createdAt,updatedAt) VALUES(?,?,?,?,?,'Published',?,?,?,?)");
 for(const [slug,title,excerpt,image,tags,daysAgo,body] of posts as any[]) ins.run(slug,title,excerpt,image,tags,day(daysAgo),body,day(daysAgo),day(daysAgo));
}

// ================= Promo codes =================
export type PromoCode={id:number;code:string;type:string;value:number;minOrder:number;expiry:string|null;usageLimit:number;usedCount:number;active:number;createdAt:string};
export const getPromoCodes=():PromoCode[]=> (db.prepare("SELECT * FROM PromoCode ORDER BY createdAt DESC").all() as any[]).map(r=>({...r}));
export function savePromoCode(p:any){
 const code=String(p.code||"").trim().toUpperCase(); if(!code)throw new Error("Code required");
 const type=p.type==="fixed"?"fixed":"percent";
 const value=Math.max(0,Math.floor(Number(p.value)||0));
 if(type==="percent"&&value>100)throw new Error("Percent discount 100 se zyada nahi ho sakta");
 const vals=[code,type,value,Math.max(0,Math.floor(Number(p.minOrder)||0)),p.expiry||null,Math.max(0,Math.floor(Number(p.usageLimit)||0)),p.active?1:0];
 try{
  if(p.id)db.prepare("UPDATE PromoCode SET code=?,type=?,value=?,minOrder=?,expiry=?,usageLimit=?,active=? WHERE id=?").run(...vals,p.id);
  else{const r=db.prepare("INSERT INTO PromoCode(code,type,value,minOrder,expiry,usageLimit,active) VALUES(?,?,?,?,?,?,?)").run(...vals);return Number(r.lastInsertRowid);}
 }catch(e:any){if(String(e.message).includes("UNIQUE"))throw new Error("Ye code pehle se maujood hai: "+code);throw e;}
 return p.id;
}
export const deletePromoCode=(id:number)=>db.prepare("DELETE FROM PromoCode WHERE id=?").run(id);
export function validatePromo(codeRaw:string,subtotal:number):{ok:true;code:string;discount:number;type:string;value:number}|{ok:false;error:string}{
 const code=String(codeRaw||"").trim().toUpperCase();
 if(!code)return{ok:false,error:"Please enter a promo code."};
 const r=db.prepare("SELECT * FROM PromoCode WHERE code=?").get(code) as any;
 if(!r||!r.active)return{ok:false,error:"This promo code is not valid."};
 if(r.expiry&&new Date(r.expiry).getTime()<Date.now())return{ok:false,error:"This promo code has expired."};
 if(r.minOrder>0&&subtotal<r.minOrder)return{ok:false,error:"This code needs a minimum order of "+rs(r.minOrder)+"."};
 if(r.usageLimit>0&&r.usedCount>=r.usageLimit)return{ok:false,error:"This promo code has reached its usage limit."};
 const discount=r.type==="percent"?Math.floor(subtotal*r.value/100):Math.min(r.value,subtotal);
 return{ok:true,code,discount:Math.min(discount,subtotal),type:r.type,value:r.value};
}
