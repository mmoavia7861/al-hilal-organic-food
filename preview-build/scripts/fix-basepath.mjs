// GitHub Pages preview lives under /al-hilal-organic-food/ (basePath).
// Next prefixes _next assets and Link hrefs, but NOT plain public-file
// paths like /images/*.jpg (next/image with unoptimized:true, OG meta,
// RSC payload, JS data). Those 404 on Pages -> pics don't show.
// Rewrite them in the exported out/ after every build (postbuild).
import { readdirSync, readFileSync, writeFileSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const BASE = "/al-hilal-organic-food";
const OUT = new URL("../out", import.meta.url).pathname;
const EXTS = new Set([".html", ".txt", ".js", ".css", ".xml", ".json"]);
// public dirs + plain <a href> routes that Next does not prefix
const PREFIXES = ["images/", "videos/", "track-order"];

let files = 0, hits = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!EXTS.has(extname(name))) continue;
    let s = readFileSync(p, "utf8");
    const before = s;
    for (const pre of PREFIXES) {
      // "/images/  '/images/  (/images/  =/images/  space/images/ (srcset)
      s = s.replaceAll(`"/${pre}`, `"${BASE}/${pre}`)
           .replaceAll(`'/${pre}`, `'${BASE}/${pre}`)
           .replaceAll(`(/${pre}`, `(${BASE}/${pre}`)
           .replaceAll(`=/${pre}`, `=${BASE}/${pre}`)
           .replaceAll(` /${pre}`, ` ${BASE}/${pre}`);
    }
    if (s !== before) {
      hits += (before.match(/\/images\//g) || []).length;
      writeFileSync(p, s);
      files++;
    }
  }
}
walk(OUT);
console.log(`fix-basepath: rewrote ${files} files under out/ with ${BASE} prefix`);

// Binary images cannot be pushed to the repo through the UTF-8 snapshot
// route, so docs/images/*.jpg do not exist on GitHub Pages (404) even
// with the right prefix. Embed the pics as data URIs in one cached
// media.js and swap every <img> pointing at /images/* to the embedded
// copy. Runs in <head> + MutationObserver so client-rendered imgs
// (cart/search/wishlist/admin) are fixed too.
const imgDir = join(OUT, "images");
const map = {};
for (const name of readdirSync(imgDir)) {
  if (!/\.(jpe?g|png|webp)$/i.test(name)) continue;
  const mime = name.endsWith(".png") ? "image/png" : name.endsWith(".webp") ? "image/webp" : "image/jpeg";
  map[name] = `data:${mime};base64,` + readFileSync(join(imgDir, name)).toString("base64");
}
const mediaJs = `// PashaFood preview media (embedded: binary pics cannot be pushed via snapshot)
(function(){var M=${JSON.stringify(map)};
function fix(el){if(!el||el.tagName!=="IMG")return;var s=el.getAttribute("src")||"";
var m=s.match(/images\\/([\\w.-]+\\.(?:jpe?g|png|webp))(?:\\?.*)?$/i);
if(m&&M[m[1]]&&s.indexOf("data:")!==0){el.src=M[m[1]];el.removeAttribute("srcset");}}
function scan(root){if(root.querySelectorAll)root.querySelectorAll("img").forEach(fix);fix(root);}
new MutationObserver(function(ms){ms.forEach(function(mu){mu.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n);});
if(mu.type==="attributes")fix(mu.target);});})
.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["src"]});
document.addEventListener("DOMContentLoaded",function(){scan(document);});
})();
`;
writeFileSync(join(OUT, "media.js"), mediaJs);

// Inject media.js into every HTML page (admin uses a relative path).
let injected = 0;
function inject(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) { inject(p); continue; }
    if (!name.endsWith(".html")) continue;
    let s = readFileSync(p, "utf8");
    if (s.includes("media.js")) continue;
    const src = p.includes(`${join(OUT, "admin")}`) ? "../media.js" : `${BASE}/media.js`;
    s = s.replace(/<head([^>]*)>/i, `<head$1><script src="${src}"></script>`);
    writeFileSync(p, s);
    injected++;
  }
}
inject(OUT);
console.log(`fix-basepath: embedded ${Object.keys(map).length} pics in media.js (${Math.round(mediaJs.length / 1024)}KB), injected into ${injected} pages`);
