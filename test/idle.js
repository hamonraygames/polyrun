(()=>{
audioInit=function(){};AC=null;
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const r=[];
for(let s=0;s<80;s++){Math.random=mul(s*7919+13);reset();time=0;let f=0;for(const i of items)if(i.k==='spike')i.dead=true;
  while(state==='play'&&f<60*300){update(1/60);f++}
  r.push(f/60);}
r.sort((a,b)=>a-b);
const med=r[40],p90=r[72];
return 'idle survival (no input, 80 runs): median '+med.toFixed(1)+'s p90 '+p90.toFixed(1)+'s max '+r[79].toFixed(1)+'s '+(med<=5&&p90<=10?'OK':'FAIL: doing nothing should end the run within seconds');
})()
