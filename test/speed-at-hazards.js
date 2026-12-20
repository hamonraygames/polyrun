(()=>{
audioInit=function(){};AC=null;
// terrain sortedness + speed multiplier at each hazard when played by simple no-input run (ignoring deaths)
let unsorted=0,spdOut=0,N=0;const dev=[];
for(let r=0;r<60;r++){
  reset();time=Math.random()*80;
  // run without dying: ghost
  for(let i=0;i<4000;i++){
    p.ghost=5;p.held=false;
    update(1/60);
    for(let k=1;k<tn.length;k++)if(tn[k].x<tn[k-1].x){unsorted++;break}
    for(const it of items){if(!it.dead&&['spike','wall','slot','tower','chasm'].includes(it.k)&&Math.abs(it.x-(dist+PX))<speed/60){N++;dev.push(p.vm)}}
    if(state!=='play')reset();
  }
}
dev.sort((a,b)=>a-b);
return 'unsorted '+unsorted+' hazards '+N+' vm@hazard min '+dev[0].toFixed(2)+' p5 '+dev[Math.floor(dev.length*.05)].toFixed(2)+' p95 '+dev[Math.floor(dev.length*.95)].toFixed(2)+' max '+dev[dev.length-1].toFixed(2);
})()
