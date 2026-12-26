import {existsSync,lstatSync,mkdirSync,readFileSync,readdirSync,realpathSync,writeFileSync} from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const [sourceArg,outArg,scope,kind,sha,slug]=process.argv.slice(2);
assert.ok(sourceArg&&outArg&&['brajesh31','brajesh31-dev'].includes(scope)&&['npm','github'].includes(kind)&&/^[a-f0-9]{40}$/.test(sha??'')&&/^[a-z0-9-]+$/.test(slug??''),'Usage: SOURCE OUT SCOPE npm|github EXACT_SHA SLUG');
if(kind==='github')assert.equal(scope,'brajesh31-dev');
const root=realpathSync(sourceArg),out=path.resolve(outArg),repo='brajesh31-dev/estuary-archive-ui',base='https://github.com/'+repo+'/blob/'+sha+'/';
assert.ok(!out.startsWith(root+path.sep));if(existsSync(out))assert.equal(readdirSync(out).length,0);mkdirSync(out,{recursive:true});
const umbrella=JSON.parse(readFileSync(path.join(root,'package.json'),'utf8'));assert.equal(umbrella.private,true);assert.equal(umbrella.license,'MIT');assert.equal(Object.keys(umbrella.dependencies??{}).length,0);assert.equal(Object.keys(umbrella.exports??{}).length,14);
const entry=umbrella.exports['./'+slug];assert.ok(entry,'unknown slug');const dir='components/'+slug+'/';assert.equal(entry.import,'./'+dir+'index.js');assert.equal(entry.types,'./'+dir+'index.d.ts');
const names=['LICENSE','README.md','API.md','index.js','index.d.ts'],name='@'+scope+'/estuary-archive-ui-'+slug,registry=kind==='github'?'https://npm.pkg.github.com':'https://registry.npmjs.org';
const evidence=[];const hash=b=>createHash('sha256').update(b).digest('hex');
for(const file of names){const src=file==='LICENSE'?file:dir+file,full=path.join(root,src);assert.ok(lstatSync(full).isFile()&&!lstatSync(full).isSymbolicLink());let bytes=readFileSync(full),result=bytes;
 if(file==='index.js'){const s=bytes.toString();assert.ok(!/^\s*import\s/m.test(s)&&!/\bimport\s*\(/.test(s)&&!/\b(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(/.test(s));assert.ok(s.includes('customElements')&&s.includes('attachShadow'));}
 if(file.endsWith('.md')){let s=bytes.toString().replaceAll('https://github.com/'+repo+'/blob/main/',base);s=s.replace(/(!?)\[([^\]]*)\]\(([^)\s]+)\)/g,(match,bang,label,target)=>{if(/^(https?:|mailto:|#|data:)/i.test(target))return match;const [raw,anchor]=target.split('#',2);const resolved=path.posix.normalize(path.posix.join(dir,raw));const short=resolved.startsWith(dir)?resolved.slice(dir.length):resolved==='LICENSE'?'LICENSE':null;const href=short&&names.includes(short)?short:base+resolved;return `${bang}[${label}](${href}${anchor?'#'+anchor:''})`;});
 if(file==='README.md'){s=s.replace(/^# ([^\n]+)\n/,m=>m+'\n## Independent component package\n\n'+(kind==='npm'?'npm staging is not final publication. Install when the exact version has been approved and is available.':'This individual release is delivered through GitHub Packages; registry read authentication may be required.')+'\n\n~~~sh\nnpm install --registry '+registry+' '+name+'@'+umbrella.version+'\n~~~\n\n~~~js\nimport "'+name+'";\n~~~\n\nThis package contains one independent original runtime, its typed contract and detailed API guide. It has no runtime dependencies; no gallery artwork is included. [Exact source]('+base+dir+'index.js) · [API](API.md) · [Umbrella library](https://github.com/'+repo+').\n\n');}
 result=Buffer.from(s);}
 writeFileSync(path.join(out,file),result);evidence.push({sourcePath:src,archivePath:file,sourceSha256:hash(bytes),archiveSha256:hash(result)});
}
const componentTitle=readFileSync(path.join(root,dir,'README.md'),'utf8').split('\n')[0].replace(/^#\s+/,'');
const manifest={name,version:umbrella.version,description:componentTitle+' — independent, dependency-free Estuary Archive native web control',type:'module',license:'MIT',private:false,sideEffects:true,main:'./index.js',types:'./index.d.ts',exports:{'.':{types:'./index.d.ts',import:'./index.js'}},files:names,homepage:'https://brajesh31-dev.github.io/estuary-archive-ui/'+dir+'demo.html',repository:{type:'git',url:'git+https://github.com/'+repo+'.git',directory:dir.slice(0,-1)},bugs:{url:'https://github.com/'+repo+'/issues'},keywords:['web-components','custom-elements','ui-controls','zero-dependencies',slug],publishConfig:{registry,access:'public',tag:'preview'}};
writeFileSync(path.join(out,'package.json'),JSON.stringify(manifest,null,2)+'\n');console.log(JSON.stringify({name,version:manifest.version,slug,commit:sha,archivePathCount:names.length+1,sourceAndArchiveHashes:evidence},null,2));
