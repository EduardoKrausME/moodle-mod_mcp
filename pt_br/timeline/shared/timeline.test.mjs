import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile,stat,readdir} from 'node:fs/promises';
import {resolve,dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {Script} from 'node:vm';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../../..');
const read=p=>readFile(resolve(root,p),'utf8');
const catalogue=JSON.parse(await read('pt_br/timeline/shared/image-descriptions.json'));
const runtime=(await read('pt_br/timeline/shared/runtime.js')).trimEnd();
const css=(await read('pt_br/timeline/shared/runtime.css')).trimEnd();
const exporter=(await read('pt_br/timeline/shared/portable-export.js')).trimEnd();
const block=(s,m)=>s.split('/* BEGIN SHARED '+m+' */\n')[1]?.split('\n/* END SHARED '+m+' */')[0];
const manifests=Object.fromEntries(await Promise.all(['pt_br','en'].map(async l=>[l,JSON.parse(await read(l+'/timeline/examples.json'))])));
test('catalogue parity and teacher-first prompts',()=>{
  assert.equal(manifests.pt_br.examples.length,10);
  assert.deepEqual(manifests.pt_br.examples.map(x=>x.path),manifests.en.examples.map(x=>x.path));
  for(const x of manifests.pt_br.examples){assert.match(x.prompt,/Qual tipo de conteúdo você deseja trabalhar/);assert.match(x.prompt,/Aguarde a resposta/);}
  for(const x of manifests.en.examples){assert.match(x.prompt,/What type of content would you like to cover in this activity/);assert.match(x.prompt,/Wait for the teacher/);}
});
for(const lang of ['pt_br','en']){
  test(lang+' standalone export',async()=>{
    const source=await read(lang+'/app.js');
    assert.equal(block(source,'PORTABLE TIMELINE EXPORT'),exporter);
    assert.doesNotThrow(()=>new Script(source));
    assert.match(source,/return makePortableTimeline\(html,sourceURL\)/);
  });
  for(const [name,descriptions] of Object.entries(catalogue)){
    test(lang+'/'+name+' inventory, accessibility and syntax',async()=>{
      const html=await read(lang+'/timeline/'+name+'.html');
      const scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
      assert.equal(scripts.length,1);
      assert.doesNotThrow(()=>new Script(scripts[0][1]));
      assert.equal(block(html,'TIMELINE RUNTIME'),runtime);
      assert.equal(block(html,'TIMELINE CSS'),css);
      assert.doesNotMatch(html,/<script[^>]+src=/i);
      const ids=JSON.parse(html.match(/const timelineImageIds = new Set\((\[[^\n]+\])\);/)[1]);
      const alts=JSON.parse(html.match(/const timelineAlt = (\{[^\n]+\});/)[1]);
      const assetRoot=JSON.parse(html.match(/const timelineAssetRoot = ("[^"\n]+");/)[1]);
      assert.deepEqual([...ids].sort(),Object.keys(descriptions).sort());
      assert.equal(new Set(ids).size,ids.length);
      assert.deepEqual(alts,Object.fromEntries(ids.map(id=>[id,descriptions[id][lang]])));
      const domIds=[...html.split('<script>')[0].matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
      assert.equal(domIds.length,new Set(domIds).size);
      for(const m of scripts[0][1].matchAll(/(?:dom|el|byId|get)\("([^"]+)"\)/g))assert.ok(domIds.includes(m[1]),m[1]);
      for(const p of [/ArrowRight|ArrowDown/,/Home/,/End/,/prefers-reduced-motion/,/aria-live="polite"/,/startTimelineImage/,/timeline-artwork-replaced/,/timeline-image-caution/])assert.match(html,p);
      for(const id of ids){
        assert.ok(alts[id].length>=20);
        const original=resolve(root,lang,'timeline',assetRoot,id+'.webp');
        assert.ok(original.startsWith(resolve(root,'pt_br/timeline/images')+'/'));
        const size=(await stat(original)).size;
        if(html.includes('const timelineOptimized = true;'))for(const width of [400,800]){
          assert.ok((await stat(resolve(dirname(original),'_optimized',id+'-'+width+'.webp'))).size<size);
        }
      }
    });
  }
}
test('171 shared originals',async()=>{
  let count=0;const base=resolve(root,'pt_br/timeline/images');
  for(const dir of await readdir(base,{withFileTypes:true}))if(dir.isDirectory())count+=(await readdir(resolve(base,dir.name))).filter(x=>x.endsWith('.webp')).length;
  assert.equal(count,171);
  assert.equal(Object.values(catalogue).reduce((n,x)=>n+Object.keys(x).length,0),171);
});

test('portable export retries missing, corrupt and unreachable responsive variants',async()=>{
  const create=(fetch,decode)=>new Function('fetch','URL','timelineExportImage',exporter.slice(exporter.indexOf('async function timelineFetchExportImage'))+';return makePortableTimeline;')(fetch,URL,decode);
  const html='const timelineImageIds = new Set(["sample"]);\nconst timelineAssetRoot = "images/demo/";\nconst timelineEmbedded = null;\nconst timelineOptimized = true;';
  for(const mode of ['http','network','decode']){
    const calls=[];
    const make=create(async url=>{
      calls.push(url.pathname);
      if(url.pathname.includes('_optimized')){
        if(mode==='network')throw Error('network error');
        if(mode==='http')return {ok:false,status:404};
        return {ok:true,blob:async()=>({corrupt:true})};
      }
      return {ok:true,blob:async()=>({corrupt:false})};
    },async blob=>{if(blob.corrupt)throw Error('corrupt image');return 'data:image/webp;base64,AA==';});
    const result=await make(html,'https://example.test/pt_br/timeline/demo.html');
    assert.deepEqual(calls,['/pt_br/timeline/images/demo/_optimized/sample-800.webp','/pt_br/timeline/images/demo/sample.webp']);
    assert.match(result,/const timelineEmbedded = \{"sample":"data:image\/webp;base64,AA=="\};/);
    assert.match(result,/const timelineOptimized = false;/);
  }
  const failing=create(async()=>({ok:false,status:404}),async()=>{throw Error('unexpected decode');});
  await assert.rejects(failing(html,'https://example.test/pt_br/timeline/demo.html'),/Unable to export timeline image: sample/);
  await assert.rejects(failing('const timelineEmbedded = null;','https://example.test/'),/Incomplete timeline image configuration/);
  assert.equal(await failing('<p>Not a timeline</p>','https://example.test/'),'<p>Not a timeline</p>');
});
