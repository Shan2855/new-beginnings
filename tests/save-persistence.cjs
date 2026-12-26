/* Run from repository root: node tests/save-persistence.cjs */
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const sources = [...fs.readFileSync('play.html', 'utf8').matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]).filter(p => !['engine/ui.js','engine/cloud.js','engine/cloud-config.js','vendor/supabase.js'].includes(p)).map(p => [p,fs.readFileSync(p,'utf8')]);
const serialize = x => JSON.stringify(x);
const KEY = 'nb_engine_v2';
function boot(disk, failing = false) {
  const c = vm.createContext({console, localStorage: {
    getItem(k) { return disk.get(k) ?? null; },
    setItem(k,v) { if (failing) throw Error('quota denied'); disk.set(k,v); }
  }});
  c.window=c;
  for(const [p,s] of sources) vm.runInContext(s,c,{filename:p});
  const G=c.NB, save=c.NBSave;
  let next, end;
  G.ui = { place(){}, toast(){}, memory(){}, changes(){}, checkResult(){},
    line(){ next=()=>G.run(); }, sms(){ next=()=>G.run(); }, fade(){ next=()=>G.run(); },
    choice(s,opts){next=()=>G.pick(opts.find(x=>!x.miss.length).o)},
    plan(p,opts){ next=()=>G.planDone(opts.filter(x=>!x.miss.length).slice(0,p.pick||1).map(x=>x.o)); },
    week(w,opts){ next=()=>{let left=w.slots; const counts=opts.map(x=>{const n=x.miss.length?0:Math.min(left,x.o.max||w.slots); left-=n; return {o:x.o,n};}); assert.equal(left,0); G.weekDone(counts)}; },
    end(n){end=n;next=null}
  };
  return {G,save,next:()=>next?.(),ended:()=>end};
}
const disk = new Map();
let app=boot(disk);
assert.equal(app.G.readSave(),null);
app.G.newGame({name:'Shan',age:28,style:'classic'}); app.G.startChapter(1); app.G.run();
function verify() {
  assert.equal(app.save.status(),'');
  const raw = JSON.parse(disk.get(KEY));
  const snap=raw.current;
  assert.equal(serialize(app.G.S),serialize(snap.S));
  assert.equal(app.save.valid(snap),true);
  return snap;
}
let nested=0, reloads=0, steps=0;
while(!app.ended() && steps++ < 1000) {
  const sv=verify();
  if (sv.frames?.length>1) nested++;
  if (steps%7===0 || sv.frames?.length>1 && nested%3===0) {
    const old=app;
    app=boot(disk);
    const saved=app.G.readSave();
    assert.deepEqual(JSON.parse(serialize(saved)),sv);
    assert.equal(app.G.resume(saved),true);
    app.G.showPending();
    assert.equal(serialize(app.G.S),serialize(old.G.S),'resume cannot double-apply choice effects');
    assert.equal(app.G.scene,old.G.scene);
    assert.equal(serialize(app.G.pending),serialize(old.G.pending));
    reloads++;
  }
  app.next();
}
assert.equal(app.ended(),1);
assert.ok(nested>0);
const complete=verify();
assert.equal(complete.S.chapter,2);
assert.equal(complete.pos.scene,null);
assert.deepEqual(complete.S.done,[1]);
assert.equal(JSON.parse(disk.get(KEY)).chapters[1].S.chapter,2);
const before=serialize(complete.S);
app=boot(disk); assert.equal(app.G.resume(app.G.readSave()),true);
assert.equal(serialize(app.G.S),before);
assert.equal(app.G.S.chapter,2); app.G.run(); verify();
const portable=app.save.exportSave(complete);
const otherDisk=new Map(); const other=boot(otherDisk);
assert.equal(other.G.readSave(),null);
assert.ok(other.save.restore(other.save.importSave(portable)));
assert.equal(other.G.resume(other.G.readSave()),true);
assert.equal(serialize(other.G.S),before);
assert.throws(()=>other.save.importSave('{"format":"new-beginnings-save","version":2,"save":{}}'));
const blocker=boot(disk,true); blocker.G.resume(blocker.G.readSave()); blocker.G.showPending(); blocker.next();
assert.match(blocker.save.status(),/Not saved/);
assert.ok(blocker.save.exportSave(blocker.save.current()));
const legacyDisk=new Map([['nb_engine_v1',JSON.stringify({...complete,version:undefined, savedAt:undefined})]]);
const legacy=boot(legacyDisk); assert.equal(legacy.G.resume(legacy.G.readSave()),true);
assert.equal(serialize(legacy.G.S),before); legacy.G.run(); assert.ok(legacyDisk.has(KEY)); assert.ok(legacyDisk.has('nb_engine_v1'));
const writerA=boot(disk), writerB=boot(disk);
writerA.G.resume(writerA.G.readSave()); writerB.G.resume(writerB.G.readSave());
writerA.G.showPending(); writerB.G.showPending();
writerA.next(); const aRev=JSON.parse(disk.get(KEY)).revision;
writerB.next(); assert.match(writerB.save.status(), /Not saved/); assert.equal(JSON.parse(disk.get(KEY)).revision,aRev);
console.log(`PASS: Chapter 1 finished after ${steps} interactions, ${reloads} cold reloads, ${nested} nested scenes; Chapter 2 resume, chapter checkpoint, portable import/export, blocked storage, legacy migration, competing tab protection.`);
