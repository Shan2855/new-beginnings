/* Integration logic test: real engine + save + cloud client, fake Auth and REST transport.
   Database CAS/RLS is tested separately against the actual Supabase project. */
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const fromPage=[...fs.readFileSync('play.html','utf8').matchAll(/<script src="([^"]+)"><\/script>/g)].map(m=>m[1]).filter(p=>!['engine/ui.js','vendor/supabase.js','engine/cloud-config.js'].includes(p)).map(p=>[p,fs.readFileSync(p,'utf8')]);
const server=new Map(), copy=o=>JSON.parse(JSON.stringify(o));
let disconnected=false;
function device(disk=new Map(), startingAccount=null, answers=[]){
  let session=startingAccount?{user:{id:startingAccount,email:startingAccount+'@example.invalid'},access_token:startingAccount}:null;
  const context=vm.createContext({
    console,setTimeout,clearTimeout,AbortController, location:{origin:'https://game.example.invalid',pathname:'/play.html'},
    localStorage:{getItem:k=>disk.get(k)??null,setItem:(k,v)=>disk.set(k,v),removeItem:k=>disk.delete(k)},
    confirm:()=>answers.shift()??false,
    NBCloudConfig:{url:'https://test.example.invalid',key:'public-test-key'},
    supabase:{createClient:()=>({auth:{
      getSession:async()=>({data:{session},error:null}),
      signInWithPassword:async({email})=>{session={user:{id:email.split('@')[0],email},access_token:email.split('@')[0]};return {data:{user:session.user,session},error:null}},
      signOut:async()=>{session=null;return{error:null}}
    }})},
    fetch:async(url,req)=>{
      if(disconnected) throw Error('offline');
      const id=req.headers.Authorization.slice(7),old=server.get(id);
      if(req.method==='GET') return {ok:true,json:async()=>old?[copy(old)]:[]};
      const p=JSON.parse(req.body);
      const ok=(old?.revision??null)===p.p_expected || old?.revision===p.p_revision;
      if(ok) server.set(id,{revision:p.p_revision,payload:copy(p.p_payload)});
      return {ok:true,json:async()=>ok};
    }
  });
  context.window=context;
  for(const [p,s] of fromPage) vm.runInContext(s,context,{filename:p});
  const g=context.NB, c=context.NBCloud, s=context.NBSave;
  let step;
  g.ui={place(){},toast(){},memory(){},changes(){},checkResult(){},line(){step=()=>g.run()},sms(){step=()=>g.run()},fade(){step=()=>g.run()},
    choice(x,opts){step=()=>g.pick(opts.find(x=>!x.miss.length).o)},plan(p,opts){step=()=>g.planDone(opts.filter(x=>!x.miss.length).slice(0,p.pick||1).map(x=>x.o))},week(){throw Error('Not needed')},end(){}};
  return {g,c,s,disk,step:()=>step(),start:()=>{g.newGame({name:'Shan',age:28,style:'classic'});g.startChapter(1);g.run();},resume:()=>{assert.ok(g.resume(g.readSave()));g.showPending();}};
}
(async()=>{
 const A=device(new Map(),null,[true]); await A.c.init(); A.start(); A.step();
 const guest=copy(A.s.snapshot()); assert.ok(A.disk.has('nb_engine_v2'));
 await A.c.login('player-a@example.invalid','password');await A.c.flush();
 assert.ok(server.has('player-a'));assert.deepEqual(server.get('player-a').payload.current.S,guest.current.S);
 assert.deepEqual(JSON.parse(A.disk.get('nb_engine_v2')),guest);
 A.resume(); A.step(); await A.c.flush();
 const B=device(new Map(),'player-a',[true]);await B.c.init();B.resume();
 assert.deepEqual(copy(B.g.S),server.get('player-a').payload.current.S);
 assert.equal(B.s.snapshot().revision,server.get('player-a').revision);
 // B writes a new version, then A attempts a stale write.
 B.step();await B.c.flush();
 const remoteRevision=server.get('player-a').revision;A.step();await A.c.flush();
 assert.ok(A.c.conflict());assert.equal(server.get('player-a').revision,remoteRevision);
 assert.match(A.c.status(),/conflict/i);
 // Cold-reopen A and choose the verified cloud copy. Unsynced local is archived.
 const recovered=device(A.disk,'player-a',[true]);await recovered.c.init();await recovered.c.flush();
 assert.ok(!recovered.c.conflict());assert.ok(recovered.s.snapshot().archives.length);
 assert.equal(recovered.s.snapshot().current.pos.scene,server.get('player-a').payload.current.pos.scene);
 recovered.resume();
 disconnected=true;recovered.step();await recovered.c.flush();assert.match(recovered.c.status(),/not synced/);
 const offline=copy(recovered.s.snapshot());
 disconnected=false;await recovered.c.flush();
 assert.deepEqual(server.get('player-a').payload.current,offline.current);
 await recovered.c.logout();assert.deepEqual(copy(recovered.s.snapshot()),guest);
 await recovered.c.login('player-b@example.invalid','password');
 assert.equal(recovered.s.snapshot(),null);assert.equal(server.has('player-b'),false);
 console.log('PASS: guest copy, second-device resume, stale write rejection, conflict archive, offline retry, sign-out and account isolation.');
})().catch(e=>{console.error(e);process.exitCode=1});
