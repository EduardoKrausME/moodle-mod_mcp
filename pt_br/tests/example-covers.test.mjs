/**
 * Keep the activity cover focused on the title, lead and teaching content.
 * Run: node --test pt_br/tests/example-covers.test.mjs
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const read=(lang,path)=>readFile(join(root,lang,path),'utf8');
const json=async(lang,path)=>JSON.parse(await read(lang,path));
const topClasses=/(?:^|\s)(?:cover-top|cover-meta|hero-top|hero-head|mastline|folio|eyebrow|kicker|overline|ms-eyebrow|tag|micro|chapter|cover-issue)(?:\s|$)/;
const coverFooterClasses=/(?:^|\s)(?:hero-footer|hero-bottom|hero-meta|markerbar|cover-meta|hero-note)(?:\s|$)/;

function assertNoLabels(fragment,pattern,path){
 for(const match of fragment.matchAll(/<(?:div|p|span|small)\b[^>]*\bclass=(["'])(.*?)\1[^>]*>/gi)){
  assert.ok(!pattern.test(match[2]),path+': unexpected decorative cover label '+match[2]);
 }
}

for(const lang of ['pt_br','en']){
 test(lang+': examples begin with their own title, without generic cover labels',async()=>{
  const catalog=await json(lang,'catalog.json');
  let reviewed=0;
  for(const category of catalog.categories){
   const manifest=await json(lang,category.manifest);
   for(const example of manifest.examples){
    const html=await read(lang,example.path);
    const body=html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[1];
    assert.ok(body,example.path);
    const heading=body.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/i);
    assert.ok(heading,example.path+' must have a title');
    assertNoLabels(body.slice(0,heading.index),topClasses,example.path);
    if(category.id==='page'){
     const after=body.slice(heading.index+heading[0].length);
     const end=after.search(/<\/(?:section|header)>/i);
     if(end>=0)assertNoLabels(after.slice(0,end),coverFooterClasses,example.path);
    }
    reviewed++;
   }
  }
  assert.ok(reviewed>=100,lang+' catalog unexpectedly incomplete');
 });
}
