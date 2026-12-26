import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import assert from 'node:assert/strict';

const root=process.cwd(),sha=process.env.GITHUB_SHA??process.argv[2];
assert.match(sha??'',/^[a-f0-9]{40}$/,'supply exact source commit SHA');
const directory=mkdtempSync(path.join(tmpdir(),'estuary-distribution-'));
function run(command,args,opts={}){
 const r=spawnSync(command,args,{cwd:root,encoding:'utf8',...opts});
 assert.equal(r.status,0,(r.stderr??'')+' '+(r.stdout??''));
 return r.stdout;
}
try{
 for(const [scope,registryKind] of [['brajesh31','npm'],['brajesh31-dev','npm'],['brajesh31-dev','github']]){
  const dest=path.join(directory,scope+'-'+registryKind),proof=JSON.parse(run(process.execPath,['tools/assemble-publish.mjs',root,dest,scope,registryKind,sha]));
  const manifest=JSON.parse(readFileSync(path.join(dest,'package.json'),'utf8'));
  assert.equal(proof.modules,14);assert.equal(manifest.private,false);
  const pack=JSON.parse(run('npm',['pack','--dry-run','--offline','--ignore-scripts','--json','--cache',path.join(directory,'cache')],{cwd:dest}))[0];
  assert.deepEqual(pack.files.map(x=>x.path).sort(),[...manifest.files,'package.json'].sort());
  assert.equal(pack.entryCount,proof.archivePathCount);assert.deepEqual(pack.bundled,[]);
  assert.ok(pack.files.every(x=>/\.(?:md|js|ts|json)$/.test(x.path)||x.path==='LICENSE'));
  console.log('PASS',registryKind,manifest.name,manifest.version,'exact code-only',pack.entryCount,'entries',proof.modules,'independent runtimes',pack.integrity);
 }
}finally{rmSync(directory,{recursive:true,force:true})}
