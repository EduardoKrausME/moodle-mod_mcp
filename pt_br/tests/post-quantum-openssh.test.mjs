import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import vm from 'node:vm';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'../..');
const slug='criptografia-pos-quantica-openssh';
const read=path=>readFile(resolve(root,path),'utf8');
const scriptOf=html=>{const matches=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert.equal(matches.length,1);return matches[0][1];};

// Minimal deterministic DOM double. This tests the inline application logic, not browser rendering.
class Element {
 constructor(tag='div'){this.tagName=tag;this.children=[];this.listeners={};this.attrs={};this.dataset={};this.textContent='';this.value='';this.hidden=false;this.disabled=false;this.checked=false;this.className='';}
 append(...nodes){this.children.push(...nodes);}
 replaceChildren(...nodes){this.children=[...nodes];this.textContent='';}
 setAttribute(key,value){this.attrs[key]=String(value);}
 removeAttribute(key){delete this.attrs[key];}
 addEventListener(type,handler){this.listeners[type]=handler;}
 querySelector(){return new Element('button');}
 focus(){}
 click(){if(!this.disabled)this.listeners.click?.();}
}
function setup(html,book){
 const nodes=new Map(),named=id=>{if(!nodes.has(id))nodes.set(id,new Element());return nodes.get(id);};
 const chapters=Array.from({length:7},()=>new Element('article')),links=Array.from({length:7},()=>new Element('button'));
 const document={getElementById:named,createElement:tag=>new Element(tag),querySelectorAll:selector=>selector==='.chapter'?chapters:links};
 if(book){for(const [id,val] of Object.entries({bit:1,ea:1,eb:-1,ec:1}))named(id).value=String(val);}
 const sandbox=vm.createContext({document,console});
 vm.runInContext(scriptOf(html),sandbox);
 return {nodes,named,chapters,links,run:code=>vm.runInContext(code,sandbox)};
}
for(const locale of ['pt_br','en']){
 test(locale+' — manifests, standalone HTML and prompt',async()=>{
  for(const cat of ['page','quiz']){
   const manifest=JSON.parse(await read(locale+'/'+cat+'/examples.json'));
   const found=manifest.examples.filter(e=>e.id===slug);assert.equal(found.length,1);
   const e=found[0];assert.equal(e.path,cat+'/'+slug+'.html');assert.ok(e.minutes>0&&e.features.length);
   assert.match(e.prompt,locale==='pt_br'?/Qual tipo de conteúdo você deseja trabalhar[\s\S]*Aguarde a resposta/:/What type of content would you like to work on[\s\S]*Wait for the teacher/);
   const html=await read(locale+'/'+e.path);
   assert.match(html,/^<!doctype html>/i);assert.match(html,/<style>[\s\S]+<\/style>/);
   assert.doesNotMatch(html,/<script[^>]+src=|<footer\b|localStorage|sessionStorage|fetch\(/i);
   assert.doesNotThrow(()=>new vm.Script(scriptOf(html)));
   assert.match(html,/aria-live="polite"/);assert.match(html,/prefers-reduced-motion/);
   assert.match(html,/https:\/\/csrc\.nist\.gov\/pubs\/fips\/203\/final/);
   assert.match(html,/https:\/\/www\.rfc-editor\.org\/rfc\/rfc10042\.html/);
  }
 });
 test(locale+' — book navigation and exhaustive toy arithmetic (1458 cases)',async()=>{
  const app=setup(await read(locale+'/page/'+slug+'.html'),true);
  assert.equal(app.chapters.filter(c=>!c.hidden).length,1);
  for(let i=0;i<7;i++){app.links[i].click();assert.equal(app.chapters[i].hidden,false);assert.equal(app.chapters.filter(c=>!c.hidden).length,1);assert.equal(app.links[i].attrs['aria-current'],'step');}
  assert.equal(app.named('next').disabled,true);app.named('previous').click();assert.equal(app.chapters[5].hidden,false);
  assert.match(app.named('calc').textContent,/v − sᵀu = 7/);
  let count=0,safe=0,fail=0;
  for(let b=0;b<=1;b++)for(let a=-4;a<=4;a++)for(let e=-4;e<=4;e++)for(let c=-4;c<=4;c++){
   const r=app.run('calculate('+[b,a,e,c].join(',')+')');
   const mod=n=>((n%17)+17)%17;
   assert.equal(r.t[0],mod(15+a));assert.equal(r.t[1],mod(11+e));
   assert.equal(r.w,mod(8*b+a+e+c-2));
   const dist=(x,y)=>Math.min(mod(x-y),mod(y-x));assert.equal(r.decoded,dist(r.w,8)<dist(r.w,0)?1:0);
   count++;r.good?safe++:fail++;
  }
  assert.equal(count,1458);assert.ok(safe>0&&fail>0);
  for(const id of ['ea','eb','ec'])app.named(id).value='4';
  app.named('ea').listeners.input();assert.equal(app.named('labstate').className,'bad');
  app.named('resetlab').click();assert.equal(app.named('labstate').className,'ok');
 });
 test(locale+' — quiz selections, ordering, retries, review and reset',async()=>{
  const app=setup(await read(locale+'/quiz/'+slug+'.html'),false);
  const questions=app.run('Q');
  assert.equal(questions.length,12);
  assert.equal(questions.filter(q=>q[1]==='multi').length,4);
  assert.equal(questions.filter(q=>q[1]==='order').length,1);
  for(let i=0;i<questions.length;i++){
   assert.equal(app.run('index'),i);
   const q=questions[i];assert.ok(q[3].length&&new Set(q[3]).size===q[3].length);
   assert.ok(q[3].every(v=>Number.isInteger(v)&&v>=0&&v<q[2].length));
   if(i===0){app.run('state[0].selection=[1];check()');assert.equal(app.run('state[0].first'),false);}
   if(q[1]==='order'){
    app.named('check').click();assert.equal(app.run('state[index].correct'),false);
    for(const p of [1,3,2])app.run('move('+p+',-1)');
    assert.equal(app.run('JSON.stringify(state[index].selection)'),'[0,1,2,3]');
   }else{
    const rows=app.named('answers').children;
    for(const answer of q[3]){const input=rows[answer].children[0];input.checked=true;input.listeners.change();}
   }
   app.named('check').click();assert.equal(app.run('state[index].correct'),true,'Question '+(i+1));
   app.named('next').click();
  }
  assert.equal(app.named('summary').hidden,false);
  assert.equal(app.named('countChecked').textContent,'12/12');
  assert.equal(app.named('countCorrect').textContent,'12/12');
  assert.equal(app.named('countFirst').textContent,'10/12');
  app.named('results').children[0].children.at(-1).click();assert.equal(app.run('index'),0);
  app.run('showSummary()');app.named('restart').click();assert.equal(app.run('index'),0);assert.equal(app.run('state[0].first'),null);
  assert.equal(app.named('check').disabled,true);
 });
}
