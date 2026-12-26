import assert from "node:assert/strict";
import {readFileSync,mkdtempSync,rmSync,existsSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {spawnSync} from "node:child_process";

const manifest=JSON.parse(readFileSync("package.json","utf8"));
const registry=JSON.parse(readFileSync("registry.json","utf8"));
assert.equal(manifest.private,true,"Source manifest must remain private; publishing uses a separately authorized staged variant.");
for(const key of ["dependencies","optionalDependencies","peerDependencies"]){
 assert.equal(Object.keys(manifest[key]??{}).length,0,"Unexpected runtime "+key);
}
const expected=new Set(["README.md","LICENSE","package.json","docs/architecture.md","docs/README.md"]);
for(const component of registry.components){
 const root=component.path,slug=root.split("/").at(-1),entry=manifest.exports?.["./"+slug];
 assert.equal(entry?.import,"./"+root+"/index.js","Missing standalone module export for "+slug);
 assert.equal(entry?.types,"./"+root+"/index.d.ts","Missing declaration export for "+slug);
 for(const name of ["index.js","index.d.ts","README.md"]){
  const file=root+"/"+name;
  assert(existsSync(file),"Missing distribution file: "+file);
  expected.add(file);
 }
}
assert.equal(Object.keys(manifest.exports??{}).length,registry.components.length,"Unexpected package exports");
const cache=mkdtempSync(join(tmpdir(),"estuary-pack-audit-"));
try{
 const command=spawnSync("npm",["--cache",cache,"pack","--dry-run","--json","--ignore-scripts","--offline"],{encoding:"utf8",maxBuffer:4*1024*1024});
 assert.equal(command.status,0,command.stderr??"npm pack dry-run failed");
 const result=JSON.parse(command.stdout);
 assert.equal(result.length,1,"Expected one package inventory");
 const actual=new Set(result[0].files.map(file=>file.path));
 for(const file of expected)assert(actual.has(file),"Archive is missing approved file: "+file);
 for(const file of actual)assert(expected.has(file),"Archive contains unexpected file: "+file);
 assert.equal(actual.size,expected.size);
 console.log("Verified offline private developer manifest (not staged publication) and exact code/docs-only archive inventory: "+actual.size+" entries, "+registry.components.length+" independent exports. No publication attempted.");
}finally{rmSync(cache,{recursive:true,force:true})}
