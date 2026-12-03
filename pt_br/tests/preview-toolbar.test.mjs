import test from "node:test";
import assert from "node:assert/strict";
import {readFile} from "node:fs/promises";
import {Script,runInNewContext} from "node:vm";

for(const lang of ["pt_br","en"]){
 test(lang+" preview toolbar adapts to the host viewport",async()=>{
  const base=new URL("../../"+lang+"/",import.meta.url);
  const [html,css,js]=await Promise.all(["index.html","styles.css","app.js"].map(path=>readFile(new URL(path,base),"utf8")));
  assert.doesNotThrow(()=>new Script(js));
  for(const id of ["tab-preview","tab-html","tab-prompt","open-tab","fullscreen-preview","copy-code"]){
   assert.match(html,new RegExp('id="'+id+'"[^>]*aria-label="[^"]+"'));
  }
  assert.match(css,/data-host-device="mobile"\] \.device-controls\{display:none\}/);
  assert.match(css,/data-host-device="mobile"\] \.dialog-action-right\{grid-column:2\}/);
  const source=js.slice(js.indexOf("const previewDevices="),js.indexOf('deviceControls.addEventListener("click"'));
  const buttons=["desktop","tablet","mobile"].map(device=>({dataset:{device},hidden:false,setAttribute(name,value){this[name]=value;}}));
  const nodes={dialog:{dataset:{device:"desktop"}},preview:{hidden:false}};
  const window={innerWidth:1440,innerHeight:900,matchMedia:()=>({matches:window.coarse}),coarse:false};
  const context={nodes,window,deviceControls:{querySelectorAll:()=>buttons,hidden:false}};
  runInNewContext(source,context);
  for(const [width,height,coarse,host,visible] of [
   [390,844,true,"mobile",["mobile"]],
   [844,390,true,"mobile",["mobile"]],
   [768,1024,true,"tablet",["tablet","mobile"]],
   [1366,1024,true,"tablet",["tablet","mobile"]],
   [1440,900,false,"desktop",["desktop","tablet","mobile"]]
  ]){
   Object.assign(window,{innerWidth:width,innerHeight:height,coarse});
   context.syncPreviewViewport(true);
   assert.equal(nodes.dialog.dataset.hostDevice,host);
   assert.equal(nodes.dialog.dataset.device,host);
   assert.deepEqual(buttons.filter(b=>!b.hidden).map(b=>b.dataset.device),visible);
   assert.equal(context.deviceControls.hidden,host==="mobile");
  }
  context.setPreviewDevice("tablet");
  Object.assign(window,{innerWidth:390,innerHeight:844,coarse:true});
  context.syncPreviewViewport();
  assert.equal(nodes.dialog.dataset.device,"mobile");
  context.setPreviewDevice("desktop");
  assert.equal(nodes.dialog.dataset.device,"mobile");
  nodes.preview.hidden=true;
  Object.assign(window,{innerWidth:1024,innerHeight:768,coarse:true});
  context.syncPreviewViewport();
  assert.equal(context.deviceControls.hidden,true);
 });
}
