(()=>{
const node=()=>new Proxy(function(){},{get:(t,k)=>k==='gain'||k==='frequency'||k==='Q'?{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){},cancelScheduledValues(){}}:k==='length'?1:(()=>node()),set:()=>true,apply:()=>node()});
const fake={currentTime:0,sampleRate:44100,destination:node(),createBuffer:()=>({getChannelData:()=>new Float32Array(44100)})};
for(const k of['createOscillator','createGain','createBiquadFilter','createBufferSource','createDynamicsCompressor','createStereoPanner','createDelay','createWaveShaper'])fake[k]=()=>node();
AC=fake;master=node();bus=node();filt=node();audioInit=function(){};
const par=()=>({value:1,setTargetAtTime(){},setValueAtTime(){},linearRampToValueAtTime(){},cancelScheduledValues(){}});
trk={playbackRate:par()};tlp={frequency:par()};tf={gain:par()};tdk={gain:par()};dwet={gain:par()};
reset();time=0;fz=0;let maxfz=0,calls=0,bad=0;
const used=new Set();
for(let f=0;f<60*600;f++){
  fake.currentTime=f/60;
  if(f%7===0)S(['foedie','jump','shoot','good','gate'][f%5]);
  if(f===60*100)muted=true;if(f===60*105){muted=false}
  if(f%600===0)items=f%1200===0?[{k:'arena',x:dist+PX-10,w:500}]:[];
  if(f===60*200)trk=undefined;
  schedule();
  if(trk&&state==='play'&&wasTm&&f>60*110&&f<60*190&&(sstep-Math.ceil(songT/STEP))>3)bad++;
  maxfz=Math.max(maxfz,fz);calls++;
  state=f>60*300&&f<60*330?'over':'play';
}
return 'sound ok, desync '+bad+', steps '+sstep+' max fz '+maxfz.toFixed(2);
})()
