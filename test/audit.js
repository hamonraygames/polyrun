(()=>{
audioInit=function(){};AC=null;
const o=[];
// structural audit of generated levels
let bad=0,gatesN=0,minGap=1e9;
for(let run=0;run<200;run++){
  reset();time=Math.random()*120;
  for(let i=0;i<120;i++)segment();
  for(const g of gates){
    gatesN++;
    const st=items.filter(i=>i.k==='pick'&&i.g===g);
    const goods=st.filter(i=>i.ok);
    if(!st.length||goods.some(i=>!g.v.includes(i.sh))||st.filter(i=>!i.ok).some(i=>g.v.includes(i.sh)))bad++;
    const byst={};st.forEach(i=>(byst[i.st]=byst[i.st]||[]).push(i));
    for(const id in byst){const o=byst[id];if(!o.some(i=>g.v.includes(i.sh))||o.some(i=>i.ok!==g.v.includes(i.sh))||(o.length===2&&o[0].sh===o[1].sh))bad++}
  }
}
o.push('gates '+gatesN+' bad '+bad);
return o.join('\n');
})()
