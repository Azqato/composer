// Runs every symphony through the TypeScript engine and the Rust engine; compares every day bit for bit.
const fs=require('fs'),path=require('path'),vm=require('vm');
const [,,repo,...dirs]=process.argv;require(process.env.PARITY_BUNDLE);const B=globalThis.BENCH;
const cache=path.join(repo,'backtest','price-cache');const ctx={window:{}};vm.createContext(ctx);
const load=t=>{const f=path.join(cache,t.replace(/[^A-Za-z0-9.-]/g,'_')+'.js');if(!fs.existsSync(f))return null;vm.runInContext(fs.readFileSync(f,'utf8'),ctx);const e=ctx.window.__BT_PRICES__[t];return e.dates.map((d,i)=>({date:d,adjClose:e.closes[i]}))};
const ms=()=>Number(process.hrtime.bigint())/1e6;
const same=(a,b)=>Object.is(a,b);
function cmpRuns(x,y){
  if(x.firstValid!==y.firstValid)return 'firstValid '+x.firstValid+' vs '+y.firstValid;
  for(let t=0;t<x.allocations.length;t++){
    if(x.valid[t]!==y.valid[t])return 'valid differs at day '+t;
    const ka=Object.keys(x.allocations[t]),kb=Object.keys(y.allocations[t]);
    if(ka.join()!==kb.join())return 'keys differ at day '+t+': '+ka+' | '+kb;
    for(const k of ka)if(!same(x.allocations[t][k],y.allocations[t][k]))return 'weight differs at day '+t+' '+k+': '+x.allocations[t][k]+' vs '+y.allocations[t][k];
  }
  return '';
}
(async()=>{
  const ok=await B.engineReady();console.log('wasm loaded:',ok);
  let pass=0,fail=0;const rows=[];
  for(const dir of dirs)for(const f of fs.readdirSync(dir)){
    const txt=fs.readFileSync(path.join(dir,f),'utf8');const m=txt.match(/\] = (\{[\s\S]*\});/);const j=JSON.parse(m?m[1]:txt);
    const name=String(j.name||f).slice(0,30);
    let tick;try{tick=[...new Set(['SPY',...B.symphonyTickers(j)])]}catch(e){rows.push({name,result:'compile: '+String(e.message).slice(0,50)});continue}
    const pd={};const miss=tick.filter(t=>!(pd[t]=load(t)));if(miss.length){rows.push({name,result:'skip, not cached: '+miss.slice(0,3)});continue}
    const ds=[...new Set(tick.flatMap(t=>pd[t].map(p=>p.date)))].sort();
    const lk={};for(const t of tick){const mp=new Map(pd[t].map(p=>[p.date,p.adjClose]));let last=null;lk[t]=ds.map(d=>{const v=mp.get(d);if(v!=null)last=v;return v??last})}
    B.setWasmEnabled(false);let a=ms(),ts,tw,w,e1,e2;
    try{ts=B.runSymphony(j,ds,lk)}catch(e){e1=e.message}const tTs=ms()-a;
    B.setWasmEnabled(true);a=ms();try{w=B.runSymphony(j,ds,lk)}catch(e){e2=e.message}const tW=ms()-a;const fb=B.fb();
    // full backtest both ways: metrics must match exactly
    const input={strategy:{type:'symphony',name,symphonyJson:j},benchmark:'SPY',startDate:null,endDate:null};
    let r1,r2;B.setWasmEnabled(false);try{r1=await B.runBacktest(input,pd,0.04)}catch(e){r1={err:e.message}}
    B.setWasmEnabled(true);try{r2=await B.runBacktest(input,pd,0.04)}catch(e){r2={err:e.message}}
    const strip=r=>JSON.stringify(r,(k,v)=>k==='generatedAt'?undefined:v);
    let result;
    if(e1||e2)result=(e1===e2?'same error: ':'ERROR MISMATCH: ')+String(e1||e2).slice(0,40);
    else if(fb)result='fell back: '+fb.slice(0,40);
    else{const d=cmpRuns(ts,w);result=d?'DIFF '+d:(strip(r1)===strip(r2)?'identical':'METRICS DIFFER')}
    if(result==='identical'||result.startsWith('same error'))pass++;else fail++;
    rows.push({name,days:ds.length,tsMs:+tTs.toFixed(0),rustMs:+tW.toFixed(0),x:+(tTs/tW).toFixed(1),result});
  }
  console.table(rows);console.log('pass',pass,'other',fail);process.exitCode=fail?1:0;
})();
