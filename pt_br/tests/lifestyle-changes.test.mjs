import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {Script} from 'node:vm';
const html=await readFile(new URL('../quiz/mudancas-no-estilo-de-vida.html',import.meta.url),'utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
function fixture(){
 class Element{constructor(){this.children=[];this.events={};this.checked=false;this.disabled=false;this.hidden=false;this.textContent='';this.classList={add(){},remove(){}};}append(...items){this.children.push(...items);}replaceChildren(){this.children=[];}setAttribute(){}focus(){}addEventListener(n,f){this.events[n]=f;}}
 const e=Object.fromEntries(['choices','status','check','solution','retry'].map(id=>[id,new Element()]));
 const context={document:{getElementById:id=>e[id],createElement:()=>new Element()}};
 new Script(js).runInNewContext(context);
 const rows=()=>e.choices.children.map(c=>({input:c.children[0].children[0],text:c.children[0].children[1].textContent,feedback:c.children[1]}));
 return {e,rows};
}
test('dez alternativas, bloqueio sem resposta e reinício',()=>{const {e,rows}=fixture();assert.equal(rows().length,10);assert.equal(e.solution.disabled,true);e.check.events.click();assert.match(e.status.textContent,/Selecione/);rows()[0].input.checked=true;e.check.events.click();assert.equal(e.check.disabled,true);assert.ok(rows().every(r=>!r.feedback.hidden&&r.input.disabled));e.solution.events.click();assert.equal(rows().filter(r=>r.input.checked).length,6);e.retry.events.click();assert.ok(rows().every(r=>!r.input.checked&&!r.input.disabled));});
test('seleção de todas as opções não concede pontuação integral',()=>{const {e,rows}=fixture();for(const r of rows())r.input.checked=true;e.check.events.click();assert.match(e.status.textContent,/2 de 6 pontos/);});
test('gabarito correto recebe pontuação integral',()=>{const {e,rows}=fixture();for(const r of rows())r.input.checked=/^(Reduzir|Praticar|Buscar|Incluir|Parar)/.test(r.text);e.check.events.click();assert.match(e.status.textContent,/6 de 6 pontos/);});
test('manifesto contém o exemplo e prompt reutilizável',async()=>{const m=JSON.parse(await readFile(new URL('../quiz/examples.json',import.meta.url),'utf8'));const matches=m.examples.filter(x=>x.id==='mudancas-no-estilo-de-vida');assert.equal(matches.length,1);assert.match(matches[0].prompt,/Qual tipo de conteúdo você deseja trabalhar/);assert.match(matches[0].prompt,/Aguarde a resposta/);assert.match(html,/OMS - Hipertensão/);assert.doesNotMatch(html,/<script[^>]+src=/);});
