(()=>{
audioInit=function(){};AC=null;
const save=()=>structuredClone({p,items,gates,tn,dist,time,speed,score,streak,genX,lvl,cam,state,cause,shots,kills,ber,bossN,lastBoss,zc,fid,hitstop,killT,camOff,camV,zPunch,shakeX,shakeY,shakeMag});
const load=o=>{({p,items,gates,tn,dist,time,speed,score,streak,genX,lvl,cam,state,cause,shots,kills,ber,bossN,lastBoss,zc,fid,hitstop,killT,camOff,camV,zPunch,shakeX,shakeY,shakeMag}=o);parts=[];msgs=[];rings=[]};
const GROUND=['spike','wall','slot','tower','chasm'];
const ahead=pw=>items.filter(i=>!i.dead&&(GROUND.includes(i.k)||FOES[i.k]||i.k==='meteor')&&i.x+(i.w||0)>pw+8).sort((a,b)=>a.x-b.x)[0];
// default policy used after the candidate's first move: jump shortly before the next hazard
function policy(st){
  const pw=dist+PX,h=ahead(pw);
  if(st.hold>=0){st.hold++;if(st.hold===st.h)release()}
  const ch=items.find(i=>!i.dead&&i.k==='chaser'&&pw-i.x>-10&&pw-i.x<90);
  if(ch&&!p.air&&st.hold<0){press();st.hold=0;st.h=24;st.dj=false}
  if(!p.air&&h&&(st.hold<0||st.hold>st.h)){
    const d=h.x-pw;
    if(h.k!=='meteor'&&!(h.k==='slot'&&p.n<5)&&!(h.k==='wall'&&p.n>=6)&&d<=(FOES[h.k]?24:13)*speed/60){press();st.hold=0;st.h=24;st.dj=false}
  }
  if(p.air&&p.n>=5&&!p.dj&&p.vy<0&&st.hold>=0&&!st.dj){press();st.dj=true}
}
function rollout(c,frames){
  const st={hold:-1,h:24,dj:false};let f=0;
  if(c){press();st.hold=0;st.h=c.h;st.dj=false}
  while(f<frames&&state==='play'){policy(st);update(1/60);f++}
  return(state==='play'?1000:0)+p.n*50+(p.shield?60:0);
}
const CANDS=[null,{h:6},{h:14},{h:40}];
function bot(maxF){
  reset();time=0;let f=0,st={hold:-1,h:24,dj:false};
  while(state==='play'&&f<maxF){
    const pw=dist+PX,h=ahead(pw);
    const met=items.some(i=>i.k==='meteor'&&!i.dead&&i.ph<1.2&&Math.abs(i.x-pw)<speed*1.3);
    if(((h&&h.x-pw<speed*1.1)||met)&&!p.air){
      const snap=save();let bestV=-1e9,bi=0;
      CANDS.forEach((c,i)=>{load(structuredClone(snap));release();const v=rollout(c,100);if(v>bestV+.001){bestV=v;bi=i}});
      load(structuredClone(snap));
      if(CANDS[bi]){press();st.hold=0;st.h=CANDS[bi].h;st.dj=false}
    }
    policy(st);
    update(1/60);f++;
  }
  return{f,cause,n:p.n,t:Math.round(time)};
}
function mul(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const res=[];let fails=0;
for(let r=SEED0;r<SEED1;r++){Math.random=mul(r*7919+13);const x=bot(60*150);if(x.cause){fails++;res.push('seed '+r+' '+JSON.stringify(x))}else res.push('seed '+r+' survived '+x.t+'s n='+x.n)}
const ts=res.map(r=>+(r.match(/"t":(\d+)/)||r.match(/survived (\d+)s/))[1]).sort((x,y)=>x-y);
const med=ts[Math.floor(ts.length/2)];
res.push('seeds '+SEED0+'-'+SEED1+' deaths '+fails+' survival min '+ts[0]+'s median '+med+'s max '+ts[ts.length-1]+'s '+(med>=45&&ts[0]>=20?'OK':'FAIL: bot should reach a median of 45s and never die before 20s'));
return res.join('\n');
})()
