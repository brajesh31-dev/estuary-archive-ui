import assert from "node:assert/strict";
import {readFileSync, readdirSync, existsSync, statSync} from "node:fs";
import {resolve, relative, dirname, sep, extname} from "node:path";

const root=process.cwd(), reg=JSON.parse(readFileSync("registry.json","utf8"));
const requiredRoot=["README.md","CONTRIBUTING.md","SECURITY.md","SUPPORT.md","CODE_OF_CONDUCT.md","LICENSE","ARTWORK.md","CHANGELOG.md"];
const requiredDocs=["README.md","API-INDEX.md","architecture.md","integration.md","forms-events.md","accessibility.md","design-system.md","testing.md","security-model.md","distribution.md","versioning.md","releasing.md","troubleshooting.md"];
for(const path of requiredRoot) assert(existsSync(path), "Missing root document: "+path);
for(const name of requiredDocs) assert(existsSync("docs/"+name), "Missing handbook document: "+name);
const rootReadme=readFileSync("README.md","utf8");
const apiIndex=readFileSync("docs/API-INDEX.md","utf8");
for(const component of reg.components){
  const readme=component.path+"/README.md";
  const api=component.path+"/API.md";
  const types=component.path+"/index.d.ts";
  for(const file of [readme,api,types]) assert(existsSync(file),"Incomplete developer contract: "+file);
  const guide=readFileSync(api,"utf8");
  for(const section of ["### State schema","### Observed attributes, normalization and reset","## Interaction and rendering","## Event contract","## Forms, lifecycle and disabled state","## Verification and limitations"]){
    assert(guide.includes(section),api+" lacks "+section);
  }
  assert(guide.includes(component.tag),api+" must identify the actual registered tag");
  assert(readFileSync(readme,"utf8").includes(component.tag),readme+" must identify the actual registered tag");
  assert(rootReadme.includes(api),"Root component table omits "+api);
  assert(apiIndex.includes("../"+api),"API directory omits "+api);
}
const countLabel=new RegExp("\\b"+reg.components.length+"\\s+original independent controls\\b");
assert(countLabel.test(rootReadme),"Root overview must state actual implemented count");
for(const name of ["runtime-pipeline.svg","control-families.svg"]){
  const svg=readFileSync("docs/diagrams/"+name,"utf8");
  assert(svg.includes("<svg")&&svg.includes("<title")&&svg.includes("<desc"),"Missing descriptive original architecture visual: "+name);
}
function walk(dir){
  return readdirSync(dir,{withFileTypes:true}).flatMap(entry=>{
    if(entry.name.startsWith(".")||entry.name==="node_modules"||entry.name==="_site")return [];
    const abs=resolve(dir,entry.name);
    return entry.isDirectory()?walk(abs):entry.isFile()&&extname(entry.name)===".md"?[abs]:[];
  });
}
const errors=[];
for(const file of walk(root)){
  // Ignore code fences: examples often deliberately reference consumer-local paths.
  const md=readFileSync(file,"utf8").replace(/(```|~~~)[\s\S]*?\1/g,"");
  for(const match of md.matchAll(/!?\[[^\]\n]*\]\(([^)\n]+)\)/g)){
    const link=match[1].trim().replace(/^<|>$/g,"").split(/\s+["']/)[0];
    if(!link||/^(https?:|mailto:|#)/i.test(link))continue;
    const raw=link.split("#")[0].split("?")[0];
    if(!raw)continue;
    let decoded;
    try{decoded=decodeURIComponent(raw)}catch{errors.push(relative(root,file)+": invalid local link "+link);continue}
    const target=resolve(dirname(file),decoded);
    if(target!==root&&!target.startsWith(root+sep)){errors.push(relative(root,file)+": link leaves project "+link);continue}
    if(!existsSync(target))errors.push(relative(root,file)+": missing local link "+link);
  }
}
assert.equal(errors.length,0,errors.join("\n"));
console.log("Verified root and handbook docs, "+reg.components.length+" per-component guides/API contracts, descriptive diagrams and repository-local Markdown links.");
