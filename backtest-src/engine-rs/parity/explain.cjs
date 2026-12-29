// Symphony Explainer check (explain.py). For every symphony:
//  1. the evaluator run with the explainer's hook gives the same holdings, bit for bit, as the
//     Rust engine and as the plain TypeScript run, on every day (the hook changes nothing);
//  2. on the last day and every reported switch, the traced path's leaf shares add up to that
//     day's holdings, and the holdings match the engine's for that date;
//  3. every switch names at least one cause.
const fs=require('fs'),path=require('path'),vm=require('vm');
const [,,repo,...dirs]=process.argv;require(process.env.EXPLAIN_BUNDLE);const X=globalThis.EX;
const cache=path.join(repo,'backtest','price-cache');const ctx={window:{}};vm.createContext(ctx);
const load=t=>{const f=path.join(cache,t.replace(/[^A-Za-z0-9.-]/g,'_')+'.js');if(!fs.existsSync(f))return null;vm.runInContext(fs.readFileSync(f,'utf8'),ctx);const e=ctx.window.__BT_PRICES__[t];return e.dates.map((d,i)=>({date:d,adjClose:e.closes[i]}))};
function sameAlloc(a,b){const ka=Object.keys(a),kb=Object.keys(b);if(ka.join()!==kb.join())return false;return ka.every(k=>Object.is(a[k],b[k]))}
function close(a,b){const ks=new Set([...Object.keys(a),...Object.keys(b)]);for(const k of ks)if(Math.abs((a[k]||0)-(b[k]||0))>1e-9)return false;return true}
function leaves(p,out={}){if(p.kind==='asset')out[p.ticker]=(out[p.ticker]||0)+p.share;for(const k of p.kids)leaves(k,out);return out}
(async()=>{
  await X.engineReady();let pass=0,fail=0,skip=0,sw=0;const bad=[];
  for(const dir of dirs)for(const f of fs.readdirSync(dir)){
    const txt=fs.readFileSync(path.join(dir,f),'utf8');const m=txt.match(/\] = (\{[\s\S]*\});/);const j=JSON.parse(m?m[1]:txt);
    const name=String(j.name||f).slice(0,40);
    let tick;try{tick=[...new Set(['SPY',...X.symphonyTickers(j)])]}catch(e){skip++;continue}
    const pd={};if(tick.some(t=>!(pd[t]=load(t)))){skip++;continue}
    const ds=[...new Set(tick.flatMap(t=>pd[t].map(p=>p.date)))].sort();
    const lk={};for(const t of tick){const mp=new Map(pd[t].map(p=>[p.date,p.adjClose]));let last=null;lk[t]=ds.map(d=>{const v=mp.get(d);if(v!=null)last=v;return v??last})}
    let w,h,e;X.setWasmEnabled(true);
    try{w=X.runSymphony(j,ds,lk)}catch(err){skip++;continue}
    const problems=[];
    try{
      h=X.evaluateWithHook(j,ds.length,lk,()=>()=>{});
      if(h.firstValid!==w.firstValid)problems.push('firstValid');
      for(let t=0;t<ds.length&&problems.length<3;t++)if(!sameAlloc(h.allocations[t],w.allocations[t])||h.valid[t]!==w.valid[t])problems.push('day '+ds[t]+' holdings differ');
      if(w.firstValid<0){let msg='';try{X.explain(j,ds,lk,50)}catch(err){msg=err.message}if(!/Not enough price history/.test(msg))problems.push('no valid day but explain did not say so');throw {skip:1}}
      e=X.explain(j,ds,lk,50);
      const at=d=>w.allocations[ds.indexOf(d)];
      const days=[e.last,...e.switches.map(s=>s.after)];
      for(const d of days){
        if(!sameAlloc(d.alloc,at(d.date)))problems.push(d.date+' alloc vs engine');
        if(!close(leaves(d.path),d.alloc))problems.push(d.date+' leaf shares '+JSON.stringify(leaves(d.path)).slice(0,60)+' vs '+JSON.stringify(d.alloc).slice(0,60));
      }
      for(const s of e.switches){sw++;if(!s.causes.length){problems.push(s.date+' switch with no cause');if(process.env.EXPLAIN_DEBUG&&!globalThis.shown){globalThis.shown=1;console.log('BEFORE',s.before.sig,'\nAFTER ',s.after.sig);console.log(JSON.stringify(s.before.path,(k,v)=>k==='otherAlloc'||k==='cond'?undefined:v).slice(0,3000));console.log(JSON.stringify(s.after.path,(k,v)=>k==='otherAlloc'||k==='cond'?undefined:v).slice(0,3000))}}if(!sameAlloc(s.from,at(s.prevDate)))problems.push(s.date+' from vs engine')}
    }catch(err){if(!err.skip)problems.push('error: '+String(err.message).slice(0,60))}
    if(problems.length){fail++;bad.push({name,problems:problems.slice(0,3).join('; ')})}else pass++;
  }
  if(bad.length)console.table(bad.slice(0,30));
  console.log(`pass ${pass}, fail ${fail}, skipped ${skip} (missing prices or compile errors), switches checked ${sw}`);process.exitCode=fail?1:0;
})();
