/**
 * Product branding in the Portuguese and English galleries.
 * Run: node --test pt_br/tests/branding.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Script} from 'node:vm';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const oldName=/\bmod\s+mcp\b|mod\s*<[^>]+>\s*mcp\b|\bmodmcp\b/i;
for(const [lang,name,initials] of [['pt_br','Experiência Interativa','EI'],['en','Interactive Experience','IE']]){
 test(lang+': correct product name in gallery branding and catalogue',async()=>{
  const read=path=>readFile(join(root,lang,path),'utf8');
  const index=await read('index.html');
  const catalog=JSON.parse(await read('catalog.json'));
  const schema=JSON.parse(await read('manifest.schema.json'));
  const app=await read('app.js');
  const brand=index.match(/<a class="brand"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert.ok(brand);
  assert.ok(brand.replace(/<[^>]+>/g,'').includes(name));
  assert.ok(brand.includes('>'+initials+'</span>'));
  for(const value of [index,catalog.title,schema.title,app]){
   assert.doesNotMatch(value,oldName);
   assert.ok(value.includes(name)||value.replace(/<[^>]+>/g,'').includes(name));
  }
  assert.match(index,/github\.com\/EduardoKrausME\/moodle-mod_mcp/);
  assert.doesNotThrow(()=>new Script(app));
  const games=JSON.parse(await read('games/examples.json'));
  const local=JSON.parse(await read('game-coloque-na-ordem-correta/examples.json'));
  assert.deepEqual(games.examples.filter(item=>item.path.startsWith('game-coloque-na-ordem-correta/')),local.examples);
  assert.doesNotMatch(JSON.stringify(local),oldName);
  assert.doesNotMatch(await read('game-complete-as-lacunas/ciclo-da-agua.html'),oldName);
 });
}
test('root redirect preserves the public path and product name',async()=>{
 const index=await readFile(join(root,'index.html'),'utf8');
 assert.match(index,/<title>Exemplos da Experiência Interativa<\/title>/);
 assert.doesNotMatch(index,oldName);
 assert.match(index,/\.\/pt_br\//);
});
