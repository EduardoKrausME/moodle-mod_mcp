import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';
const root=new URL('../../',import.meta.url);
for(const locale of ['pt_br','en'])for(const kind of ['page','quiz']){
 test(locale+'/'+kind+' pitot-static',async()=>{
  const dir=locale+'/'+kind+'/',slug='da-chamine-ao-aviao';
  const html=await readFile(new URL(dir+slug+'.html',root),'utf8');
  const m=JSON.parse(await readFile(new URL(dir+'examples.json',root),'utf8'));
  assert.equal(m.examples.filter(e=>e.id===slug&&e.path===kind+'/'+slug+'.html').length,1);
  assert.match(html,/^<!doctype html>/);
  assert.doesNotMatch(html,/<script[^>]+src=|<footer\b/);
  const scripts=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  assert.equal(scripts.length,1);
  assert.doesNotThrow(()=>new Script(scripts[0][1]));
  if(kind==='page'){
   const code=scripts[0][1].match(/function calculate\(v,cp\)\{[^}]+\}/)[0];
   const calc=new Script(code+';calculate').runInNewContext();
   const q=.5*1.225*50**2;
   assert.ok(Math.abs(calc(50,0)[0]-q)<1e-8);
   assert.equal(calc(50,0)[4],50);
   assert.ok(Math.abs(calc(50,-.1)[3]-q*1.1)<1e-8);
   assert.ok(Math.abs(calc(50,.1)[3]-q*.9)<1e-8);
   assert.equal(calc(0,.4)[4],0);
   assert.equal((html.match(/<svg /g)||[]).length,6);
  }else{
   const qs=JSON.parse(scripts[0][1].match(/const questions=(.*?),plates=/)[1]);
   assert.equal(qs.length,12);
   for(const q of qs){assert.equal(q.options.length,4);assert.ok(q.key.length>=1);assert.equal(new Set(q.key).size,q.key.length);assert.ok(q.key.every(k=>k>=0&&k<4));assert.ok(q.feedback);}
  }
 });
}
