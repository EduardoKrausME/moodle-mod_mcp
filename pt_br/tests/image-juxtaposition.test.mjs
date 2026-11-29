import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {Script} from 'node:vm';
const root=new URL('../',import.meta.url);
const read=path=>readFile(new URL(path,root),'utf8');
const path='custom/ecce-homo-eis-o-homem.html';
const html=await read(path);
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];

test('manifesto registra a comparação e o prompt começa pelo tema do professor',async()=>{
  const manifest=JSON.parse(await read('custom/examples.json'));
  const items=manifest.examples.filter(x=>x.id==='ecce-homo-eis-o-homem');
  assert.equal(items.length,1);
  assert.equal(items[0].path,path);
  assert.match(items[0].prompt,/Qual tipo de conteúdo você deseja trabalhar/);
  assert.match(items[0].prompt,/Aguarde a resposta/);
});

test('HTML independente preserva as duas fotografias e os créditos de origem',()=>{
  assert.match(html,/<html lang="pt-BR">/);
  assert.match(html,/Associated Press \(AP\)/);
  assert.match(html,/type="range" min="0" max="100" step="1" value="50"/);
  const images=[...html.matchAll(/src="data:image\/jpeg;base64,([^"]+)"/g)];
  assert.equal(images.length,2);
  const sha=base64=>{
    const bytes=Buffer.from(base64,'base64');
    return createHash('sha1').update('blob '+bytes.length+'\0').update(bytes).digest('hex');
  };
  assert.equal(sha(images[0][1]),'d40b3162808f61a4b11dbbfd2a081cf4243ffd5d');
  assert.equal(sha(images[1][1]),'805f5a1d97f1381dc800987eba20716bcc05e8f7');
  assert.doesNotMatch(html,/<script[^>]+src=|<img[^>]+src=["']https?:/i);
  assert.doesNotThrow(()=>new Script(script));
});

function fixture(){
  const elements=new Map();
  for(const id of ['comparison','position','position-text','show-before','show-after','reset']){
    elements.set(id,{
      value:'',textContent:'',events:{},attributes:{},position:'',
      style:{setProperty(name,value){elements.get('comparison').position=value;}},
      addEventListener(name,handler){this.events[name]=handler;},
      setAttribute(name,value){this.attributes[name]=value;},
      getBoundingClientRect(){return {top:100,height:400};},
      setPointerCapture(id){this.captured=id;}
    });
  }
  new Script(script).runInNewContext({document:{getElementById:id=>elements.get(id)}});
  return elements;
}

test('controle nativo, extremos e reinício sincronizam a comparação',()=>{
  const e=fixture(),stage=e.get('comparison'),range=e.get('position');
  assert.equal(stage.position,'50%');
  range.value='75';range.events.input();
  assert.equal(stage.position,'75%');
  assert.equal(range.attributes['aria-valuetext'],'Antes: 75% | Depois: 25%');
  e.get('show-before').events.click();assert.equal(stage.position,'100%');
  e.get('show-after').events.click();assert.equal(stage.position,'0%');
  e.get('reset').events.click();assert.equal(stage.position,'50%');
});

test('arraste vertical limita os valores e encerra o gesto quando cancelado',()=>{
  const e=fixture(),stage=e.get('comparison');
  stage.events.pointerdown({pointerId:1,isPrimary:true,button:0,clientY:200});
  assert.equal(stage.captured,1);assert.equal(stage.position,'25%');
  stage.events.pointermove({pointerId:2,clientY:500});assert.equal(stage.position,'25%');
  stage.events.pointermove({pointerId:1,clientY:900});assert.equal(stage.position,'100%');
  stage.events.pointerup({pointerId:1,clientY:50});assert.equal(stage.position,'0%');
  stage.events.pointermove({pointerId:1,clientY:300});assert.equal(stage.position,'0%');
  stage.events.pointerdown({pointerId:3,isPrimary:true,button:0,clientY:300});
  stage.events.pointercancel({pointerId:3});
  stage.events.pointermove({pointerId:3,clientY:400});assert.equal(stage.position,'50%');
});
