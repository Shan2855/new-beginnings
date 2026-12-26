/* Prove the pre-expansion game can complete Chapter 3, then an expanded build can
   restore the exact saved state and play Chapter 4. No production DB access. */
const assert = require('node:assert/strict'), fs = require('node:fs'), vm = require('node:vm');
const paths = [...fs.readFileSync('play.html','utf8').matchAll(/<script src="([^"]+)"><\/script>/g)]
  .map(m=>m[1]).filter(p=>!['engine/ui.js','engine/cloud.js','engine/cloud-config.js','vendor/supabase.js'].includes(p));
const KEY='nb_engine_v2';
const json=o=>JSON.stringify(o);
function boot(disk, legacy=false, policy=0) {
  const c=vm.createContext({console, localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}});
  c.window=c;
  for(const p of paths) {
    if(legacy && /^story\/ch(?:[4-9]|10)(?:_|\.)/.test(p)) continue;
    vm.runInContext(fs.readFileSync(p,'utf8'),c,{filename:p});
  }
  vm.runInContext(fs.readFileSync('tests/playthrough.js','utf8'),c);
  const G=c.NB;
  let next=null,end=null;
  G.ui={place(){},toast(){},memory(){},changes(){},checkResult(){},
    line(){next=()=>G.run()},sms(){next=()=>G.run()},fade(){next=()=>G.run()},
    choice(s,opts){const allowed=opts.filter(o=>!o.miss.length);assert.ok(allowed.length,'no feasible choice: '+G.scene);next=()=>G.pick(allowed[policy%allowed.length].o)},
    plan(p,opts){next=()=>G.planDone(opts.filter(o=>!o.miss.length).slice(0,p.pick||1).map(o=>o.o))},
    week(w,opts){next=()=>{let left=w.slots;const counts=opts.map(x=>{const n=x.miss.length?0:Math.min(left,x.o.max||w.slots);left-=n;return {o:x.o,n}});assert.equal(left,0);G.weekDone(counts)}},
    end(n){end=n;next=null}
  };
  return {c,G,save:c.NBSave,next:()=>{assert.ok(next);next()},ended:()=>end,finish(n){let guard=0;while(end!==n&&guard++<6000){assert.ok(next,'stalled '+G.scene);next()}assert.equal(end,n);}};
}
const disk=new Map();
const old=boot(disk,true); assert.equal(old.G.story.ch[4],undefined);
old.G.newGame({name:'Legacy tester',age:28,style:'classic'});
for(let n=1;n<=3;n++){old.G.startChapter(n);old.G.run();old.finish(n);}
let boundary=JSON.parse(disk.get(KEY));
assert.equal(boundary.current.S.chapter,4);
assert.equal(boundary.current.pos.scene,null);
assert.deepEqual(boundary.current.S.done,[1,2,3]);
assert.deepEqual(Object.keys(boundary.chapters),['1','2','3']);
let app=boot(disk);
assert.ok(app.save.valid(app.G.readSave()));
assert.ok(app.G.resume(app.G.readSave()));
assert.equal(json(app.G.S),json(boundary.current.S));
assert.equal(json(app.G.save.starts[4]),json(boundary.current.S));
app.G.run();let taps=0,reloads=0;
while(!app.ended()&&taps++<6000){
  const raw=JSON.parse(disk.get(KEY));
  assert.ok(app.save.valid(raw.current));
  assert.equal(json(raw.current.S),json(app.G.S));
  if(taps%9===0){const previous=app;app=boot(disk);assert.ok(app.G.resume(app.G.readSave()));app.G.showPending();assert.equal(json(app.G.S),json(previous.G.S));assert.equal(json(app.G.pending),json(previous.G.pending));reloads++;}
  app.next();
}
assert.equal(app.ended(),4);
const complete=JSON.parse(disk.get(KEY));
assert.equal(complete.current.S.chapter,5);
assert.deepEqual(complete.current.S.done,[1,2,3,4]);
for(let n=1;n<=3;n++)assert.equal(json(complete.chapters[n]),json(boundary.chapters[n]));
assert.equal(complete.current.S.flags.c4_complete,true);
assert.ok(complete.current.S.memories.some(m=>m.id==='c4_after_hours'));
assert.equal(complete.current.S.flags.internship,boundary.current.S.flags.internship);
for(const [k,v] of Object.entries(boundary.current.S.flags)){
  if(!['relationship'].includes(k))assert.equal(json(complete.current.S.flags[k]),json(v),'unexpected changed prior flag '+k);
}
const lint=app.c.NBTEST.lint(4);assert.deepEqual(Array.from(lint),[]);
const pathsByNight=new Set(), pathsByTeam=new Set();
const decisionCounts=[], runCount=50;
for(let i=1;i<=runCount;i++){
  const run=app.c.NBTEST.play(i*7919,4);
  assert.deepEqual(Array.from(run.errors),[], 'seed '+i);
  assert.equal(run.flags.c4_complete,true);
  pathsByNight.add(run.flags.c4_night);pathsByTeam.add(run.flags.c4_team);decisionCounts.push(run.path.filter(x=>x.includes('#')).length);
}
assert.equal(pathsByNight.size,3);assert.equal(pathsByTeam.size,3);
console.log('PASS: pre-expansion Ch1–3 save imported without changes; Chapter 4 complete, previous checkpoints unchanged; '+reloads+' cold reloads; '+runCount+' seeded runs, all 3 night routes and team routes, '+Math.min(...decisionCounts)+'–'+Math.max(...decisionCounts)+' choices per run.');
