(()=>{
audioInit=function(){};AC=null;
const o=[];
let bad=0,gatesN=0,picks=0;
for(let run=0;run<200;run++){
  reset();time=Math.random()*120;
  for(let i=0;i<120;i++)segment();
  for(const it of items)if(it.k==='pick')picks++;
  for(let k=1;k<tn.length;k++)if(tn[k].x<tn[k-1].x){bad++;break}
  for(const g of gates){
    gatesN++;
    const ob=items.find(i=>i.g===g&&i.k===g.ty);
    if(!ob){bad++;continue}
    if(ob.k==='wall'&&ob.hgt!==115)bad++;
    if(ob.k==='tower'&&ob.hgt!==115)bad++;
    if(ob.k==='slot'&&(ob.clear!==48||ob.top!==110))bad++;
    if(ob.k==='chasm'&&ob.w>Math.round(baseSpeed(time)*.95)+1)bad++;
    if(ob.k==='chasm'&&ob.w>baseSpeed(time)*.75&&!items.some(i=>i.k==='pad'&&i.x<ob.x&&i.x>ob.x-80))bad++;
  }
}
o.push('gates '+gatesN+' bad '+bad+' picks '+picks);
// every shape must be able to pass every obstacle undamaged
function sim(ty,n,t0,c){
  reset();time=t0;items=[];gates=[];tn=[{x:-3000,y:0},{x:6000,y:0}];lvl=0;genX=dist+PX+300;
  segment(ty);
  p.n=n;p.shield=false;p.inv=0;
  const ob=items.find(i=>i.k===ty),end=ob.x+(ob.w||0)+150;
  let f=0,jumped=false,dj=false;
  while(state==='play'&&dist+PX<end&&f<900){
    const d=ob.x-(dist+PX),lead=c.lead*speed/60;
    if(!jumped&&d<=lead&&!(ty==='slot'&&n<5)&&!(ty==='chasm'&&ob.w>baseSpeed(t0)*.75)){press();jumped=true;p._f=0}
    if(jumped&&p._f===c.h)release();
    if(jumped)p._f++;
    if(jumped&&n>=5&&!dj&&p.air&&p.vy<c.dv){press();dj=true}
    update(1/60);f++;
  }
  return state==='play'&&p.n===n;
}
const CAND=[];for(const lead of[8,12,16,20,26,32,40])for(const h of[8,20,60])for(const dv of[-1e9,100,0,-200])CAND.push({lead,h,dv});
let fail=0;const fails=[];
for(const ty of['wall','slot','tower','chasm'])for(const t0 of[8,40,100,200])for(let n=3;n<=8;n++){
  if(!CAND.some(c=>sim(ty,n,t0,c))){fail++;fails.push(ty+' n='+n+' t='+t0)}
}
o.push('passable fails '+fail+(fails.length?' '+fails.join(', '):''));
return o.join('\n');
})()
