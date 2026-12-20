(()=>{
const node=()=>new Proxy(function(){},{get:(t,k)=>k==='gain'||k==='frequency'||k==='Q'?{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}}:k==='length'?1:(()=>node()),set:()=>true,apply:()=>node()});
const fake={currentTime:0,sampleRate:44100,destination:node(),createBuffer:()=>({getChannelData:()=>new Float32Array(44100)})};
for(const k of['createOscillator','createGain','createBiquadFilter','createBufferSource','createDynamicsCompressor','createStereoPanner','createDelay','createWaveShaper'])fake[k]=()=>node();
AC=fake;master=node();bus=node();filt=node();audioInit=function(){};
reset();time=0;fz=0;let maxfz=0,calls=0;
const used=new Set();
for(let f=0;f<60*600;f++){
  fake.currentTime=f/60;
  if(f%7===0)S(['foedie','jump','shoot','good','gate'][f%5]);
  schedule();maxfz=Math.max(maxfz,fz);calls++;
  state='play';
}
return 'sound ok, steps '+sstep+' max fz '+maxfz.toFixed(2);
})()
