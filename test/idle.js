(()=>{
audioInit=function(){};AC=null;
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const res=[];
for(let r=SEED0;r<SEED1;r++){Math.random=mul(r*7919+13);reset();time=0;let f=0;
  while(state==='play'&&f<60*240){update(1/60);f++}
  res.push((f/60).toFixed(0)+'s '+Math.round(score)+' '+(cause||'alive'));}
return 'idle (no input): '+res.join(' | ');
})()
