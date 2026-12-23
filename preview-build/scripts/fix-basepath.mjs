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
