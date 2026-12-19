import crypto from "node:crypto"; import { cookies } from "next/headers";
export const hashPw=(pw:string)=>{const s=crypto.randomBytes(16).toString("hex");return s+":"+crypto.scryptSync(pw,s,64).toString("hex");};
export const verifyPw=(pw:string,stored:string)=>{const [s,h]=stored.split(":");return crypto.timingSafeEqual(Buffer.from(h,"hex"),crypto.scryptSync(pw,s,64));};
const secret=()=>process.env.ADMIN_SESSION_SECRET||"al-hilal-local-preview-secret-change-in-env";
export const makeSession=()=>{const exp=Date.now()+1000*60*60*24*7;const sig=crypto.createHmac("sha256",secret()).update(String(exp)).digest("hex");return exp+"."+sig;};
export async function isAdmin(){const c=(await cookies()).get("ah_admin")?.value;if(!c)return false;const [exp,sig]=c.split(".");if(!exp||Number(exp)<Date.now())return false;return crypto.createHmac("sha256",secret()).update(exp).digest("hex")===sig;}
