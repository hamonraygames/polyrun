(()=>{
audioInit=function(){};AC=null;
let GOODS=0,BADS=0;
const _collect=collect;collect=function(it){if(it.ok)GOODS++;else BADS++;_collect(it)};
function save(){return structuredClone({p,items,gates,tn,dist,time,speed,score,streak,genX,stId,lvl,cam,state,cause,shake})}
function load(o){({p,items,gates,tn,dist,time,speed,score,streak,genX,stId,lvl,cam,state,cause,shake}=o);parts=[];msgs=[]}
const CANDS=[null,{h:6},{h:14},{h:40}];
function sim(c,frames){
  let f=0,pressed=false;
  const g0=GOODS,b0=BADS;
  while(f<frames&&state==='play'){
    if(c&&f===0){press();}
    if(c&&f===c.h)release();
    if(c&&pressed===false&&f>0&&p.air&&p.vy<80&&!p.dj&&SH[p.n].dj&&f<c.h+40){press();pressed=true}
    update(1/60);f++;
  }
  return(state==="play"?1000:0)+(GOODS-g0)*30-(BADS-b0)*60;
}
function bot(seed,maxF){
  reset();time=0;let f=0;
  while(state==='play'&&f<maxF){
    if(!p.air||(SH[p.n].dj&&!p.dj)){
      const snap=save();let bestV=-1e9,bi=0;const pw=dist+PX,hz=items.filter(i=>!i.dead&&['spike','tower','chasm','slot','wall','dot'].includes(i.k)&&i.x+(i.w||0)>pw-30).sort((a,b)=>a.x-b.x)[0];const HZ=hz?Math.min(150,Math.ceil(((hz.x+(hz.w||0)-pw)+170)/speed*60)):45;
      CANDS.forEach((c,i)=>{load(structuredClone(snap));const v=sim(c,HZ);if(v>bestV+.001){bestV=v;bi=i}});
      load(structuredClone(snap));
      if(CANDS[bi]){press();p._h=CANDS[bi].h;p._f=-1}
    }
    if(p._h!==undefined){p._f++;if(p._f===p._h){release()}}
    update(1/60);f++;
  }
  const ng=gates.find(g=>!g.passed);return{f,cause,n:p.n,gate:ng&&(ng.ty+'['+ng.v+']'),air:p.air,vy:Math.round(p.vy),h:Math.round(p.h),dg:ng&&Math.round(ng.x-dist-PX),goods:GOODS,bads:BADS};
}
const res=[];
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let fails=0;
for(let r=SEED0;r<SEED1;r++){Math.random=mul(r*7919+13);const x=bot(r,60*150);if(x.cause){fails++;res.push('seed '+r+' '+JSON.stringify(x))}}
res.push('seeds '+SEED0+'-'+SEED1+' fails '+fails);
return res.join('\n');
})()
