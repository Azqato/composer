// Random symphonies that exercise every block and indicator the evaluator supports.
const fs=require('fs'),path=require('path');const out=process.argv[2],count=+process.argv[3]||60;
let seed=1;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const pick=a=>a[Math.floor(rnd()*a.length)];const int=(a,b)=>a+Math.floor(rnd()*(b-a+1));
// mixed start dates: SPY 1993, QQQ 1999, TQQQ/SOXL 2010, UVXY 2011, BITO 2021...
const T=['SPY','QQQ','TLT','GLD','TQQQ','SOXL','UVXY','BND','XLK','IEF','SQQQ','SPXL','BIL','KMLM','SVXY','TMF','VTV','UPRO'];
const FNS=['relative-strength-index','rsi','moving-average-price','exponential-moving-average-price','cumulative-return','moving-average-return',
  'standard-deviation-return','stdev-price','standard-deviation-price','max-drawdown','current-price','upper-bollinger','lower-bollinger',
  'percentage-price-oscillator','percentage-price-oscillator-signal'];
const CMP=['gt','lt','gte','lte','>','<'];
const params=fn=>fn.startsWith('percentage')?{'short-window':int(5,15),'long-window':int(20,40),'signal-window':int(5,12)}:{window:int(2,60)};
const ind=(tk)=>{const fn=pick(FNS);return {fn,ticker:tk||pick(T),params:params(fn)}};
function cond(d){
  const r=rnd();
  if(d<2&&r<0.15)return {'condition-type':'compound',operator:pick(['all','any']),conditions:[cond(d+1),cond(d+1),...(rnd()<0.4?[cond(d+1)]:[])]};
  if(r<0.25)return {'condition-type':'binary-compound',operator:pick(['all','any']),comparator:pick(CMP),tickers:[pick(T),pick(T)],lhs:ind('%'),rhs:rnd()<0.5?{constant:int(-10,80)}:ind('%')};
  const c={'condition-type':'binary',comparator:pick(CMP),lhs:ind(),rhs:rnd()<0.5?{constant:int(-5,80)}:ind()};
  if(rnd()<0.3)c['for-days']=int(2,5);if(rnd()<0.2)c['lhs-days-ago']=int(1,3);if(rnd()<0.2)c['rhs-days-ago']=int(1,3);
  if(rnd()<0.15)c['rhs-weight']=0.5+rnd();if(rnd()<0.15)c['rhs-bias']=int(-3,3);
  return c;
}
function node(d){
  const r=rnd();
  if(d>=4||r<0.18)return {step:'asset',ticker:pick(T)};
  const kids=(a,b)=>Array.from({length:int(a,b)},()=>node(d+1));
  const k=pick(['group','equal','specified','invvol','filter','filter','if','iflegacy','switch','mixed','enterexit']);
  switch(k){
    case 'group':return {step:'group',name:'g',children:kids(1,2)};
    case 'equal':return {step:'wt-cash-equal',children:kids(1,3)};
    case 'specified':return {step:'wt-cash-specified',children:kids(2,3).map(c=>({...c,weight:{num:int(1,9),den:10}}))};
    case 'invvol':return {step:'wt-inverse-vol','window-days':int(5,40),children:kids(2,3)};
    case 'filter':{const fn=pick(FNS);return {step:'filter','sort-by-fn':fn,'sort-by-fn-params':params(fn),'select-fn':pick(['top','bottom']),'select-n':int(1,3),children:kids(2,4)}}
    case 'if':return {step:'if',children:[{step:'if-child','is-else-condition?':false,condition:cond(0),children:kids(1,2)},
      ...(rnd()<0.85?[{step:'if-child','is-else-condition?':true,children:kids(1,2)}]:[])]};
    case 'iflegacy':{const fn=pick(FNS),fixed=rnd()<0.6;return {step:'if',children:[{step:'if-child','is-else-condition?':false,comparator:pick(CMP),
      'lhs-fn':fn,'lhs-val':pick(T),'lhs-window-days':int(2,50),'lhs-fn-params':params(fn),'rhs-fixed-value?':fixed,
      ...(fixed?{'rhs-val':int(0,80)}:{'rhs-fn':pick(FNS),'rhs-val':pick(T),'rhs-window-days':int(2,50)}),
      ...(rnd()<0.3?{'for-days':int(2,4)}:{}),children:kids(1,2)},{step:'if-child','is-else-condition?':true,children:kids(1,2)}]}}
    case 'switch':{const n=int(1,3);return {step:'switch',conditions:Array.from({length:n},()=>cond(1)),children:Array.from({length:n+1},()=>node(d+1))}}
    case 'mixed':return {step:'mixed',operand:ind(),from:int(10,40),to:int(50,90),children:kids(2,2)};
    case 'enterexit':return {step:'enter-exit',enter:cond(1),exit:cond(1),children:kids(2,2)};
  }
}
for(let i=0;i<count;i++){seed=1000+i*7919;const sym={step:'root',name:'fuzz-'+i,rebalance:pick(['daily','weekly','monthly']),children:[node(0)]};
  fs.writeFileSync(path.join(out,'fuzz-'+String(i).padStart(3,'0')+'.json'),JSON.stringify(sym))}
console.log('wrote',count);
