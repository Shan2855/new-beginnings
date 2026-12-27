/* Asset registration smoke test; no cloud SDK, browser account or live save. */
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const paths = [...fs.readFileSync('play.html','utf8').matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map(m=>m[1]).filter(p=>!['engine/ui.js','engine/cloud.js','engine/cloud-config.js','vendor/supabase.js'].includes(p));
const ctx = vm.createContext({console, localStorage: {getItem:()=>null,setItem:()=>{}}}); ctx.window=ctx;
const src = p=>fs.readFileSync(p,'utf8');
let preCast, prePlaces;
for(const path of paths) {
  if(path==='data/season-art.js') {
    preCast=JSON.parse(JSON.stringify(ctx.CAST)); prePlaces=JSON.parse(JSON.stringify(ctx.PLACES));
  }
  vm.runInContext(src(path),ctx,{filename:path});
}
assert.ok(preCast && prePlaces, 'art registry not loaded');
const chars=['nurul','msang','unclelim','mdmyeo','celeste'];
const places=['bazaar','tiffin','reunion','u7_latenight','u7_stairwell','u8_homestay','u8_market','u9_northlight','u9_rooftop','u10_riverboat','u10_conference'];
const copy=x=>JSON.parse(JSON.stringify(x));
const isWebp=path=>{const b=fs.readFileSync(path);assert.ok(b.length>1024, path+' is too small');assert.equal(b.toString('ascii',0,4),'RIFF');assert.equal(b.toString('ascii',8,12),'WEBP');};
for(const id of chars){
  const c=copy(ctx.CAST[id]); isWebp(c.art.neutral.file); assert.equal(c.art.neutral.file,'assets/art/season1/characters/'+id+'_neutral.webp');
  delete c.art; const old=preCast[id]; delete old.art; assert.deepEqual(c,old);
}
for(const id of places){
  const p=copy(ctx.PLACES[id]); isWebp(p.file); assert.equal(p.file,'assets/art/season1/places/'+id+'.webp');
  delete p.file; const {sheet,cell,tint,blur,...old}=prePlaces[id]; assert.deepEqual(p,old);
}
for(const id of Object.keys(preCast)) if(!chars.includes(id)) assert.deepEqual(copy(ctx.CAST[id]),preCast[id],id+' changed');
for(const id of Object.keys(prePlaces)) if(!places.includes(id)) assert.deepEqual(copy(ctx.PLACES[id]),prePlaces[id],id+' changed');
assert.deepEqual(Object.keys(ctx.CAST).sort(),Object.keys(preCast).sort(),'cast additions');
assert.deepEqual(Object.keys(ctx.PLACES).sort(),Object.keys(prePlaces).sort(),'place additions');
console.log('PASS: 5 character portraits and 11 location backgrounds registered, valid WebP assets; all IDs, labels, unrelated art and cast metadata unchanged.');

/* Call the actual UI's asynchronous art methods using a minimal DOM and image
   adapter. The adapter verifies local WebP dimensions; no browser/cloud access. */
function dimensions(path) {
  const bytes=fs.readFileSync(path), kind=bytes.toString('ascii',12,16);
  if(kind==='VP8X') return [1+bytes.readUIntLE(24,3),1+bytes.readUIntLE(27,3)];
  if(kind==='VP8 ') return [bytes.readUInt16LE(26)&0x3fff,bytes.readUInt16LE(28)&0x3fff];
  if(kind==='VP8L') { const bits=bytes.readUInt32LE(21); return [(bits&0x3fff)+1,((bits>>>14)&0x3fff)+1]; }
  throw Error('Unrecognized WebP header: '+path);
}
function element(id) {
  const node={id,style:{},dataset:{},className:'',textContent:'',value:'',firstElementChild:null,
    classList:{add(){},remove(){},toggle(){},contains(){return false;}},
    addEventListener(){},querySelectorAll(){return []}};
  Object.defineProperty(node,'innerHTML',{set(html){this.html=html;if(id==='spr')this.firstElementChild=element('fig');},get(){return this.html||'';}});
  return node;
}
const elements=new Map();
const get=id=>{if(!elements.has(id))elements.set(id,element(id));return elements.get(id);};
get('hEnergy').firstElementChild=element('meter');
ctx.document={getElementById:get,querySelectorAll:()=>[],addEventListener:()=>{}};
ctx.matchMedia=()=>({matches:true});
ctx.Image=class {
  set src(path){try{[this.naturalWidth,this.naturalHeight]=dimensions(path);this.onload();}catch(error){this.onerror();}}
};
vm.runInContext(src('engine/ui.js'),ctx,{filename:'engine/ui.js'});
const flush=()=>new Promise(resolve=>setImmediate(resolve));
(async()=>{
  await flush();
  ctx.NB.newGame({name:'Art QA',age:28,style:'classic'});
  for(const id of places){
    ctx.NB.S.place=id;ctx.NB.ui.place(id);await flush();
    const active=['bgA','bgB'].map(get).find(e=>e.style.opacity===1);
    assert.ok(active?.style.backgroundImage.includes('/'+id+'.webp'),id+' did not render');
    assert.equal(active.style.backgroundSize,'100% 100%');
    assert.equal(active.style.filter,'');
    assert.equal(get('tint').className,'tint ');
    assert.deepEqual(dimensions(ctx.PLACES[id].file),[512,512]);
  }
  for(const id of chars){
    ctx.NB.ui.line({c:id,t:'Test portrait'});await flush();
    const fig=get('spr').firstElementChild;
    assert.ok(fig?.style.backgroundImage.includes('/'+id+'_neutral.webp'),id+' did not render');
    assert.equal(fig.style.backgroundSize,'100% 100%');
    assert.deepEqual(dimensions(ctx.CAST[id].art.neutral.file),[512,512]);
    const bytes=fs.readFileSync(ctx.CAST[id].art.neutral.file);
    assert.ok(bytes.toString('ascii',12,16)==='VP8X'&&(bytes[20]&0x10),id+' missing alpha flag');
  }
  console.log('PASS: actual UI art methods selected and sized all 16 dedicated files using a simulated DOM; WebP dimensions and portrait alpha verified.');
})().catch(error=>{console.error(error);process.exitCode=1});
