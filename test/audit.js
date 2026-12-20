(()=>{
audioInit=function(){};AC=null;
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const o=[];
let bad=0,segs=0,chasms=0,pads=0,picks=0,tight=0,worst=1e9;
// farthest a jump from the ground can carry shape n at this time (px)
const reach=(n,t)=>2*SH[n].jv/(2300*SH[n].gm)*baseSpeed(t)*SH[n].spd;
for(let run=0;run<200;run++){
  Math.random=mul(run*31+7);
  reset();time=Math.random()*240;
  const t=time;
  for(let i=0;i<120;i++){segment();segs++}
  for(let k=1;k<tn.length;k++)if(tn[k].x<tn[k-1].x){bad++;break}
  const ch=items.filter(i=>i.k==='chasm').sort((a,b)=>a.x-b.x);
  for(let i=0;i<ch.length;i++){
    chasms++;
    const c=ch[i],minReach=Math.min(...[3,4,5,6,7,8].map(n=>reach(n,t)));
    if(c.w>minReach*.8)tight++;
    worst=Math.min(worst,minReach/c.w);
    if(ch[i+1]&&ch[i+1].x-(c.x+c.w)<90)bad++;
  }
  for(const it of items){if(it.k==='pad')pads++;if(it.k==='pick')picks++}
}
o.push('segments '+segs+' chasms '+chasms+' ('+(chasms/segs*100).toFixed(0)+'% of segments) pads '+pads+' picks '+picks+' bad '+bad+' tight '+tight+' worst reach/width '+worst.toFixed(2));
// every shape must be able to pass every obstacle layout undamaged
function sim(ty,n,t0,c,seed){
  Math.random=mul(seed*977+5);
  reset();time=t0;items=[];gates=[];tn=[{x:-3000,y:0},{x:9000,y:0}];lvl=0;genX=dist+PX+500;
  segment(ty);
  p.n=n;p.shield=false;p.inv=0;
  const hz=items.filter(i=>['spike','wall','slot','tower','chasm'].includes(i.k));
  const end=Math.max(...hz.map(i=>i.x+(i.w||0)))+200;
  let f=0,dj=false;
  while(state==='play'&&dist+PX<end&&f<1500){
    const pw=dist+PX,h=items.filter(i=>!i.dead&&['spike','wall','slot','tower','chasm'].includes(i.k)&&i.x+(i.w||0)>pw-20).sort((a,b)=>a.x-b.x)[0];
    if(h&&!p.air&&h.x-pw<=c.lead*speed/60&&!(h.k==='slot'&&n<5)&&!(h.k==='wall'&&n>=6&&c.smash)){press();p._f=0;dj=false}
    if(p._f!==undefined){if(p._f===c.h)release();p._f++}
    if(p.air&&n>=5&&!dj&&p.vy<c.dv&&p._f>c.h){press();dj=true}
    update(1/60);f++;
  }
  return state==='play'&&p.n===n;
}
const CAND=[];for(const lead of[4,8,12,16,20,26,32])for(const h of[10,24,60])for(const dv of[100,0,-200])for(const smash of[true,false])CAND.push({lead,h,dv,smash});
let fail=0;const fails=[];
for(const ty of['spike','wall','slot','tower','chasm','pits','combo'])for(const t0 of[8,40,100,200])for(let n=3;n<=8;n++)for(let seed=0;seed<3;seed++){
  if(!CAND.some(c=>sim(ty,n,t0,c,seed))){fail++;fails.push(ty+' n='+n+' t='+t0+' s='+seed)}
}
o.push('passable fails '+fail+(fails.length?' '+fails.slice(0,12).join(', '):''));
return o.join('\n');
})()
