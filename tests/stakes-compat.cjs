/* Append-only story upgrade regression: no production database/network access.
   Old Chapter 4 completion and mid-Chapter 5 pending step must load intact. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const paths=[...fs.readFileSync('play.html','utf8').matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]).filter(p=>!['engine/ui.js','engine/cloud.js','engine/cloud-config.js','vendor/supabase.js'].includes(p));
const KEY='nb_engine_v2',copy=x=>JSON.parse(JSON.stringify(x)),json=JSON.stringify;
function boot(disk, old=false, policy=()=>0) {
  const c=vm.createContext({console,localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v)}});
  c.window=c; for(const p of paths){if(old&&/^story\/ch(?:[5-9]|10)_(?:stakes|u)\w*\.js$/.test(p))continue;vm.runInContext(fs.readFileSync(p,'utf8'),c,{filename:p})}
  const g=c.NB;let next=null,end=null;
  g.ui={place(){},toast(){},memory(){},changes(){},checkResult(){},line(){next=()=>g.run()},sms(){next=()=>g.run()},fade(){next=()=>g.run()},
    choice(s,opts){const available=opts.filter(x=>!x.miss.length);assert.ok(available.length,g.scene);next=()=>g.pick(available[policy(g.scene,s,available)%available.length].o)},
    plan(p,opts){next=()=>g.planDone(opts.filter(x=>!x.miss.length).slice(0,p.pick||1).map(x=>x.o))},
    week(w,opts){next=()=>{let left=w.slots;const counts=opts.map(x=>{const n=x.miss.length?0:Math.min(left,x.o.max||w.slots);left-=n;return {o:x.o,n}});assert.equal(left,0);g.weekDone(counts)}},end(n){end=n;next=null}};
  return {g,c,save:c.NBSave,disk,next:()=>{assert.ok(next,'stalled in '+g.scene);next()},ended:()=>end,finish(n){let i=0;while(end!==n&&i++<9000)this.next();assert.equal(end,n)}};
}
const disk=new Map();const old=boot(disk,true);
old.g.newGame({name:'Legacy tester',age:28,style:'classic'});
for(let n=1;n<=4;n++){old.g.startChapter(n);old.g.run();old.finish(n)}
const before=JSON.parse(disk.get(KEY));assert.equal(before.current.S.chapter,5);assert.deepEqual(before.current.S.done,[1,2,3,4]);assert.equal(before.current.pos.scene,null);
assert.ok(old.g.resume(old.g.readSave()));old.g.run();for(let i=0;i<8;i++)old.next();
const mid=JSON.parse(disk.get(KEY));
assert.ok(mid.current.pos.scene);
const midRestore=boot(new Map([[KEY,json(mid)]]));assert.ok(midRestore.g.resume(midRestore.g.readSave()));assert.equal(json(midRestore.g.S),json(mid.current.S));assert.equal(json(midRestore.g.pending),json(old.g.pending));
const results={};
const policies=[
  {label:'winner',pick:(scene,s,opts)=>s.q==='The case: choose on incremental profit'?0:s.q==='New information: the cash crunch'?1:0},
  {label:'lost',pick:(scene,s,opts)=>s.q==='Pick your competing team'?1:s.q==='Who takes responsibility?'?1:s.q==='The case: choose on incremental profit'?1:s.q==='New information: the cash crunch'?2:s.q==='The final question'?1:0},
  {label:'spectator',pick:(scene,s)=>s.q==='The Case Cup: forty minutes to decide'?1:0},
  {label:'declined',pick:(scene,s)=>s.q==='The Case Cup: forty minutes to decide'?2:0},
  {label:'runner',pick:(scene,s)=>s.q==='Pick your competing team'?1:s.q==='Who takes responsibility?'?1:s.q==='The case: choose on incremental profit'?0:s.q==='New information: the cash crunch'?0:s.q==='The final question'?1:0}
];
for(const p of policies){
  const nextDisk=new Map([[KEY,json(before)]]);
  let a=boot(nextDisk,false,p.pick);assert.ok(a.g.resume(a.g.readSave()));assert.equal(a.g.scene,'u5_cup_open');assert.equal(json(a.g.S),json(before.current.S));a.g.run();
  let i=0,reloads=0;while(a.g.scene!=='u5_sunday'&&i++<1000){
    if(i%11===0){const prev=a;a=boot(nextDisk,false,p.pick);assert.ok(a.g.resume(a.g.readSave()));a.g.showPending();assert.equal(json(a.g.S),json(prev.g.S));assert.equal(json(a.g.pending),json(prev.g.pending));reloads++}a.next();
  }
  assert.equal(a.g.scene,'u5_sunday');
  const snap=JSON.parse(nextDisk.get(KEY));assert.equal(snap.current.S.flags.u5_cup_result,p.label);assert.ok(snap.current.S.flags.u5_cup_complete);assert.deepEqual(snap.current.S.done,[1,2,3,4]);assert.deepEqual(snap.chapters,before.chapters);
  assert.ok(snap.current.S.stats.money>=0);results[p.label]={reloads,cashDelta:snap.current.S.stats.money-before.current.S.stats.money,decisions:snap.current.S.picks-before.current.S.picks};
}
console.log('PASS: Chapters 1–4 checkpoints unchanged. Old mid-Chapter 5 pending step resumes exactly. New Chapter 5 branch, all five Case Cup results, cold reloads and money outcomes: '+JSON.stringify(results));
/* Isolate the delayed payoff using synthetic Chapter 6 start snapshots, not player data. */
for(const [invite,expected,earned,pick] of [
  ['priority','earned',160,()=>0],
  ['open','recovered',160,()=>0],
  ['open','rejected',0,(scene,s)=>s.q==='Second place: earn one more chance'?1:0],
  ['none',undefined,0,()=>0]
]){
  const d=new Map();let a=boot(d,false,pick);a.g.newGame({name:'Payoff tester',age:28,style:'classic'});
  a.g.S.chapter=6;a.g.S.done=[1,2,3,4,5];a.g.S.flags.u5_cup_invite=invite;
  const startCash=a.g.S.stats.money;
  a.g.startChapter(6);a.g.run();let guard=0;
  while(a.g.scene!=='u6_open'&&guard++<500){
    if(guard%5===0){const prev=a;a=boot(d,false,pick);assert.ok(a.g.resume(a.g.readSave()));a.g.showPending();assert.equal(json(a.g.S),json(prev.g.S));}
    a.next()
  }
  assert.equal(a.g.scene,'u6_open');assert.equal(a.g.S.flags.u6_cup_access,expected);assert.equal(a.g.S.stats.money-startCash,earned);
  assert.equal(a.g.S.flags.u6_cup_paid,earned?true:undefined);
  const final=a.g.readSave();a=boot(d,false,pick);assert.ok(a.g.resume(final));a.g.showPending();assert.equal(a.g.S.stats.money-startCash,earned,'payment applied again on reload');
}
console.log('PASS: earned introduction, runner-up recovery, rejection, and no-invite path produce distinct earned income/access; cold reload does not repeat payment.');
