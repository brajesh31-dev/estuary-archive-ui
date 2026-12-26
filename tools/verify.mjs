import assert from "node:assert/strict";
import {readFileSync,existsSync} from "node:fs";
import {spawnSync} from "node:child_process";
const r=JSON.parse(readFileSync("registry.json","utf8"));
assert(r.target===99);assert.equal(new Set(r.components.map(c=>c.tag)).size,r.components.length);
const page=readFileSync("index.html","utf8");
for(const c of r.components){
 const file=c.path+"/index.js", source=readFileSync(file,"utf8");
 assert(source.includes(c.tag));assert(!/^\s*import\s/m.test(source),"Standalone runtime may not import other files");
 assert(!/\bimport\s*\(/.test(source),"Standalone runtime may not dynamically import dependencies");
 assert(!/<link\b[^>]*rel=["']stylesheet/i.test(source),"Runtime styling must remain inline");
 assert(!/\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(/.test(source),"Instrument runtime must not fetch network resources");
 assert.equal(spawnSync(process.execPath,["--check",file]).status,0);
 assert(existsSync(c.path+"/README.md"));assert(existsSync(c.path+"/demo.html"));assert(page.includes(c.tag));
}
assert(page.includes("<strong>"+String(r.components.length).padStart(2,"0")+"</strong> / "+r.target));
assert(existsSync("media/coastal-archive.webp"));console.log("Verified "+r.components.length+" standalone runtime modules and accurate target "+r.target);
