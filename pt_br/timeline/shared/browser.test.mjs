import test, {before,after} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,dirname,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chromium} from 'playwright';
const root=resolve(dirname(fileURLToPath(import.meta.url)),'../../..');
const catalogue=JSON.parse(await readFile(resolve(root,'pt_br/timeline/shared/image-descriptions.json'),'utf8'));
const exporter=await readFile(resolve(root,'pt_br/timeline/shared/portable-export.js'),'utf8');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.css':'text/css','.webp':'image/webp'};
let browser,server,base;
before(async()=>{
  server=createServer(async(req,res)=>{
    try{
      const path=resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname));
      if(!path.startsWith(root+'/')||!(await stat(path)).isFile()){res.writeHead(404).end();return;}
      res.writeHead(200,{'Content-Type':types[extname(path)]||'application/octet-stream'});
      res.end(await readFile(path));
    }catch{res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  base='http://127.0.0.1:'+server.address().port;
  browser=await chromium.launch({headless:true});
});
after(async()=>{await browser?.close();if(server)await new Promise(resolve=>server.close(resolve));});
const filterHosts={
  'corrida-espacial':'filters','da-flor-a-fruta':'stage-filters','do-cacau-ao-chocolate':'filters',
  'evolucao-da-vida-na-terra':'era-filters','grandes-invencoes-da-humanidade':'filters',
  'historia-da-astrologia':'filters','historia-da-astronomia':'filters',
  'historia-da-banana-pelo-mundo':'chapters','12-signos':'compare-buttons'
};
for(const lang of ['pt_br','en'])for(const name of Object.keys(catalogue)){
  test(lang+'/'+name+' gallery, keyboard, filters, review, images and breakpoints',{timeout:90000},async()=>{
    const page=await browser.newPage({viewport:{width:1280,height:850},reducedMotion:'reduce'});
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    try{
      await page.goto(base+'/'+lang+'/timeline/'+name+'.html');
      const gallery=page.locator('.timeline-gallery').first();
      const cards=gallery.locator('.timeline-event');
      await cards.first().waitFor();
      assert.ok(await cards.count()>1);
      const original=await cards.nth(1).elementHandle();
      await cards.nth(1).click();
      assert.equal(await cards.nth(1).getAttribute('aria-current'),'true');
      assert.ok(await original.evaluate(node=>node.isConnected),'selected button was rebuilt');
      await cards.first().focus();await page.keyboard.press('ArrowRight');
      assert.equal(await cards.nth(1).getAttribute('aria-current'),'true');
      assert.ok(await cards.nth(1).evaluate(node=>document.activeElement===node),'keyboard focus lost');
      const thumb=cards.nth(1).locator('img.timeline-thumb');
      await thumb.waitFor();await thumb.evaluate(node=>node.decode());
      assert.ok(await thumb.evaluate(node=>node.naturalWidth>0));
      if(filterHosts[name]){
        const filters=page.locator('#'+filterHosts[name]+' button');
        assert.ok(await filters.count()>1,'expected filter or comparison controls');
        await filters.nth(1).click();
        assert.equal(await filters.nth(1).getAttribute('aria-pressed'),'true');
        assert.ok(await cards.count()>0);
        assert.ok(await filters.nth(1).evaluate(node=>document.activeElement===node),'filter focus lost');
      }
      if(name==='grandes-invencoes-da-humanidade'){
        await page.locator('#check-order').click();
        assert.ok((await page.locator('#order-feedback').textContent()).trim());
      }else{
        const questions=page.locator('#questions button:visible,#claims button:visible');
        assert.ok(await questions.count()>1,'missing quiz controls');
        await questions.first().click();
        assert.equal(await questions.first().getAttribute('aria-pressed'),'true');
        await questions.nth(1).click();
        assert.equal(await questions.first().getAttribute('aria-pressed'),'false');
        assert.equal(await questions.nth(1).getAttribute('aria-pressed'),'true');
      }
      for(const width of [1280,768,360]){
        await page.setViewportSize({width,height:850});
        await page.waitForTimeout(100);
        assert.ok(await gallery.evaluate(el=>el.getBoundingClientRect().width<=innerWidth+2),'gallery overflows viewport');
        assert.ok(await cards.first().evaluate(el=>el.getBoundingClientRect().width>0));
      }
      assert.deepEqual(errors,[]);
    }finally{await page.close();}
  });
}
for(const lang of ['pt_br','en'])for(const name of Object.keys(catalogue))test(lang+'/'+name+' embedded HTML works offline',{timeout:90000},async()=>{
  const page=await browser.newPage();
  try{
    const url=base+'/'+lang+'/timeline/'+name+'.html';
    await page.goto(url);
    const html=await page.evaluate(async ({url,exporter})=>{
      const make=new Function(exporter+';return makePortableTimeline;')();
      return make(await (await fetch(url)).text(),url);
    },{url,exporter});
    assert.match(html,/const timelineEmbedded = \{/);
    assert.equal((html.match(/data:image\//g)||[]).length,Object.keys(catalogue[name]).length);
    const offline=await browser.newPage();
    try{
      await offline.route('**/*',route=>route.abort());
      await offline.setContent(html);
      const image=offline.locator('.timeline-gallery img.timeline-thumb').first();
      await image.waitFor();await image.evaluate(node=>node.decode());
      assert.ok((await image.getAttribute('src')).startsWith('data:image/'));
      assert.equal(await image.getAttribute('srcset'),null);
      await offline.locator('.timeline-gallery .timeline-event').nth(1).click();
      assert.equal(await offline.locator('.timeline-gallery .timeline-event').nth(1).getAttribute('aria-current'),'true');
    }finally{await offline.close();}
  }finally{await page.close();}
});
test('broken image requests preserve embedded SVG fallback',{timeout:30000},async()=>{
  const page=await browser.newPage();
  try{
    await page.route('**/*.webp',route=>route.abort());
    await page.goto(base+'/pt_br/timeline/historia-do-mundo.html');
    await page.locator('.timeline-gallery svg.timeline-thumb').first().waitFor();
    assert.equal(await page.locator('#art-use').evaluate(node=>node.closest('svg').getAttribute('aria-hidden')),null);
  }finally{await page.close();}
});
