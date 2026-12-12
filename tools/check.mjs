import assert from 'node:assert/strict';
import { readdir, readFile, stat } from 'node:fs/promises';
import { resolve, dirname, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
const root=resolve(fileURLToPath(new URL('../',import.meta.url)));
async function walk(dir){const result=[];for(const item of await readdir(dir,{withFileTypes:true})){if(['.git','node_modules'].includes(item.name))continue;const path=resolve(dir,item.name);if(item.isDirectory())result.push(...await walk(path));else result.push(path);}return result;}
const files=await walk(root);
for(const file of files){
  assert.ok(!/\.(?:pem|key|pfx|clixml|sqlite|db|zip)$/i.test(file),'Unexpected operational file: '+file);
  if(!['.md','.mjs','.html','.css','.svg','.yml',''].includes(extname(file)))continue;
  const text=await readFile(file,'utf8');
  for(const match of text.matchAll(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi))assert.equal(match[0].toLowerCase(),'connor@csmlabworks.com','Only the published project contact belongs in public files.');
  assert.ok(!/-----BEGIN [A-Z ]*PRIVATE KEY-----|(?:ghp_|github_pat_)[a-zA-Z0-9_]{20,}/.test(text),'Credential-shaped material in '+file);
  if(extname(file)==='.md')for(const match of text.matchAll(/(?:\]\(|src=")([^\s"\)]+)(?:\)|")/g)){
    const target=match[1].split('#')[0];if(!target||/^(?:https?:|mailto:|data:)/.test(target))continue;
    assert.ok(await stat(resolve(dirname(file),decodeURIComponent(target))).catch(()=>false),'Broken local reference: '+file+' -> '+target);
  }
}
console.log('Passed public package checks: '+files.length+' files, local documentation references, published email boundary, and no operational-file or credential patterns.');
