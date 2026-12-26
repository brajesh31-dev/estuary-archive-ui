import {existsSync,mkdirSync,readFileSync,readdirSync,realpathSync,statSync,writeFileSync,lstatSync} from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';

const [sourceArg,outArg,scope,registryKind,commit] = process.argv.slice(2);
if(!sourceArg||!outArg||!['brajesh31','brajesh31-dev'].includes(scope)||!['npm','github'].includes(registryKind)||! /^[a-f0-9]{40}$/.test(commit??''))throw Error('Usage: node assemble-publish.mjs SOURCE OUT SCOPE npm|github VERIFIED_COMMIT');
if(registryKind==='github'&&scope!=='brajesh31-dev')throw Error('GitHub registry owner must match the repository owner');
const root=realpathSync(sourceArg),out=path.resolve(outArg),repo='brajesh31-dev/estuary-archive-ui';
assert.ok(!out.startsWith(root+path.sep),'Output must be outside source tree');
if(existsSync(out)&&readdirSync(out).length)throw Error('Refusing to replace a non-empty output directory');
mkdirSync(out,{recursive:true});
const sourceManifest=JSON.parse(readFileSync(path.join(root,'package.json'),'utf8'));
assert.equal(sourceManifest.private,true);
assert.equal(sourceManifest.license,'MIT');
assert.equal(Object.keys(sourceManifest.dependencies??{}).length,0);
assert.equal(Object.keys(sourceManifest.optionalDependencies??{}).length,0);
const exports=sourceManifest.exports??{},entries=Object.entries(exports);
assert.equal(entries.length,14,'Release inventory must equal the 14 verified controls, not pending drafts');
const files=new Set(['LICENSE','README.md']);
const optRoot=['SECURITY.md','CONTRIBUTING.md','SUPPORT.md','CODE_OF_CONDUCT.md','CHANGELOG.md'];
for(const file of optRoot)if(existsSync(path.join(root,file)))files.add(file);
for(const file of readdirSync(path.join(root,'docs'),{withFileTypes:true}))if(file.isFile()&&/^[a-zA-Z0-9._-]+\.md$/.test(file.name))files.add('docs/'+file.name);
for(const [key,entry] of entries){
 assert.match(key,/^\.\/[a-z0-9-]+$/);const slug=key.slice(2);
 assert.equal(entry.import,'./components/'+slug+'/index.js');assert.equal(entry.types,'./components/'+slug+'/index.d.ts');
 for(const f of ['index.js','index.d.ts','README.md'])files.add('components/'+slug+'/'+f);
 for(const f of ['API.md','USAGE.md','EXAMPLES.md','ACCESSIBILITY.md','TESTING.md','MAKING-OF.md'])if(existsSync(path.join(root,'components',slug,f)))files.add('components/'+slug+'/'+f);
}
const registry=registryKind==='github'?'https://npm.pkg.github.com':'https://registry.npmjs.org';
const packageName='@'+scope+'/estuary-archive-ui';
const gitLink='https://github.com/'+repo+'/blob/'+commit+'/';
const npmInstall=registryKind==='github'?'npm install --registry https://npm.pkg.github.com '+packageName+'@'+sourceManifest.version:'npm install --registry https://registry.npmjs.org '+packageName+'@'+sourceManifest.version;
function resolveRepoLink(file,target,image=false){
 if(/^(https?:|mailto:|#|data:)/i.test(target))return target;
 const [raw,hash]=target.split('#',2);if(!raw)return target;
 const normalized=path.posix.normalize(path.posix.join(path.posix.dirname(file),raw));
 if(normalized.startsWith('../')||normalized.startsWith('/'))return target;
 if(files.has(normalized))return target;
 // Registry bundles omit gallery/diagrams; excluded local references link to exact GitHub source.
 if(existsSync(path.join(root,normalized)))return (image?'https://raw.githubusercontent.com/'+repo+'/'+commit+'/':gitLink)+normalized+(hash?'#'+hash:'');
 return target;
}
const evidence=[];
for(const file of [...files].sort()){
 const exact=path.join(root,file);assert.ok(existsSync(exact),file);assert.ok(!lstatSync(exact).isSymbolicLink(),file);assert.ok(statSync(exact).isFile(),file);
 const original=readFileSync(exact);
 if(file.endsWith('/index.js')){
  const s=original.toString('utf8');assert.ok(!/^\s*import\s/m.test(s));assert.ok(!/\bimport\s*\(/.test(s));
  assert.ok(!/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(s));assert.ok(s.includes('customElements'));assert.ok(s.includes('attachShadow'));
 }
 let contents=original;
 if(file.endsWith('.md')){
  let s=original.toString('utf8');
  s=s.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g,(m,bang,label,link)=>bang+'['+label+']('+resolveRepoLink(file,link,Boolean(bang))+')');
  if(file==='README.md'){
   const status=registryKind==='npm'?'This is a public-target staged npm preview. The version is installable after a maintainer approves it; staging alone does not publish its contents.':'This archive targets GitHub Packages; authenticated read access may be required.';
   s=s.replace(/^# ([^\n]+)\n/,m=>m+'\n## Package delivery\n\n'+status+' It contains exactly 14 original dependency-free module implementations with developer guidance and optional declarations, verified from ['+commit.slice(0,7)+'](https://github.com/'+repo+'/commit/'+commit+'). Separate showcase illustrations are not included. If your project already maps this scope to another registry, select the intended registry in that project rather than changing global npm settings.\n\nInstallation when the exact version is available:\n\n~~~sh\n'+npmInstall+'\n~~~\n\n~~~js\nimport "'+packageName+'/tide-plot";\n~~~\n\n');
  }
  if(file.startsWith('components/')&&file.endsWith('/README.md')){
   const slug=file.split('/')[1];
   const instructions='## Registry delivery and status\n\nThe exact preview module is available in this archive. '+(registryKind==='npm'?'Install from npm only after staged approval.':'Use GitHub Packages with the required read access.')+'\n\n~~~sh\n'+npmInstall+'\n~~~\n\n~~~js\nimport "'+packageName+'/'+slug+'";\n~~~\n';
   const publishedHeading=/^## Published code-only package\n[\s\S]*?(?=\n## |$)/m;
   if(publishedHeading.test(s))s=s.replace(publishedHeading,instructions);
   else s=s.trimEnd()+'\n\n'+instructions;
  }
  contents=Buffer.from(s);
 }
 const dest=path.join(out,file);mkdirSync(path.dirname(dest),{recursive:true});writeFileSync(dest,contents);
 evidence.push({path:file,sourceSha256:createHash('sha256').update(original).digest('hex'),archiveSha256:createHash('sha256').update(contents).digest('hex')});
}
const manifest={name:packageName,version:sourceManifest.version,private:false,type:'module',description:sourceManifest.description,license:'MIT',homepage:'https://brajesh31-dev.github.io/estuary-archive-ui/',bugs:{url:'https://github.com/'+repo+'/issues'},repository:{type:'git',url:'git+https://github.com/'+repo+'.git'},sideEffects:true,keywords:['web-components','custom-elements','ui-controls','interactive-components','zero-dependencies','coastal','data-visualization','accessibility'],exports,files:[...files].sort(),publishConfig:{registry,access:'public',tag:'preview'}};
writeFileSync(path.join(out,'package.json'),JSON.stringify(manifest,null,2)+'\n');
console.log(JSON.stringify({name:packageName,version:manifest.version,commit,archivePathCount:files.size+1,modules:entries.length,sourceAndArchiveHashes:evidence},null,2));
