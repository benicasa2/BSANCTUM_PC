// Adaptive score: continuous low drones + scheduled melodic voices, not a sound file loop.
// Harmony and instrumentation change by environment; tempo and dissonance follow story flags.
export class AdaptiveScore {
 constructor(){this.volume=.42;this.muted=false;this.step=0;this.next=0;this.level=.06;this.target=.06;this.mode='snow';}
 async start(){
  if(this.ctx){await this.ctx.resume();return;}
  const c=this.ctx=new AudioContext();this.master=c.createGain();this.master.gain.value=this.volume*.28;this.master.connect(c.destination);
  this.filter=c.createBiquadFilter();this.filter.type='lowpass';this.filter.frequency.value=1800;this.filter.connect(this.master);
  this.wet=c.createGain();this.wet.gain.value=.28;this.reverb=c.createConvolver();let b=c.createBuffer(2,c.sampleRate*3.2,c.sampleRate);
  for(let ch=0;ch<2;ch++){let a=b.getChannelData(ch);for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*Math.pow(1-i/a.length,3)*.35;}
  this.reverb.buffer=b;this.reverb.connect(this.wet);this.wet.connect(this.master);
  this.drone=c.createGain();this.drone.gain.value=.09;this.drone.connect(this.filter);this.oscs=[];
  for(const [ratio,detune] of [[1,-5],[1,5],[2,0],[3.004,-3]]){let o=c.createOscillator();o.type='triangle';o.frequency.value=55*ratio;o.detune.value=detune;o.connect(this.drone);o.start();this.oscs.push({o,ratio});}
  let nb=c.createBuffer(1,c.sampleRate*7,c.sampleRate),a=nb.getChannelData(0),last=0;for(let i=0;i<a.length;i++){last=(last+(Math.random()*2-1)*.02)/1.02;a[i]=last*3;}
  this.noise=c.createBufferSource();this.noise.buffer=nb;this.noise.loop=true;this.wind=c.createBiquadFilter();this.wind.type='bandpass';this.wind.frequency.value=340;this.wind.Q.value=.4;
  this.windGain=c.createGain();this.windGain.gain.value=.16;this.noise.connect(this.wind);this.wind.connect(this.windGain);this.windGain.connect(this.filter);this.noise.start();
  this.lfo=c.createOscillator();this.lfo.frequency.value=.09;let lg=c.createGain();lg.gain.value=95;this.lfo.connect(lg);lg.connect(this.wind.frequency);this.lfo.start();
  this.next=c.currentTime+.1;this.timer=setInterval(()=>this.schedule(),80);await c.resume();
 }
 setScene(mode,tension,ending=0){this.mode=mode;this.target=ending===1?.18:Math.min(1,Math.max(.04,tension+(mode==='crypt'?.12:mode==='ritual'?.08:0)));this.ending=ending;}
 setVolume(v){this.volume=Number(v);this.applyVolume();}
 toggle(){this.muted=!this.muted;this.applyVolume();return this.muted;}
 applyVolume(){if(this.ctx)this.master.gain.setTargetAtTime(this.muted?0:this.volume*.28,this.ctx.currentTime,.25);}
 tone(freq,time,duration,gain=.14,type='sine',pan=0){
  let c=this.ctx,o=c.createOscillator(),g=c.createGain(),p=c.createStereoPanner();o.type=type;o.frequency.value=freq;p.pan.value=pan;
  o.connect(g);g.connect(p);p.connect(this.filter);g.connect(this.reverb);g.gain.setValueAtTime(0,time);g.gain.linearRampToValueAtTime(gain,time+.08);g.gain.exponentialRampToValueAtTime(.0001,time+duration);o.start(time);o.stop(time+duration+.03);
 }
 schedule(){if(!this.ctx||this.ctx.state!=='running')return;const c=this.ctx;this.level+=(this.target-this.level)*.045;let t=this.level;const root=this.mode==='crypt'?36.708:this.mode==='prison'?38.89:55;
  this.oscs.forEach(({o,ratio})=>o.frequency.setTargetAtTime(root*ratio,c.currentTime,2));this.filter.frequency.setTargetAtTime(1000+t*1900,c.currentTime,1.5);
  this.drone.gain.setTargetAtTime(.065+t*.055,c.currentTime,1);this.windGain.gain.setTargetAtTime(this.mode==='snow'?.17:.06+t*.035,c.currentTime,1);
  while(this.next<c.currentTime+.25){
   const n=this.step++,when=this.next;const beat=60/(58+t*43);this.next+=beat/2;
   const pattern=this.mode==='snow'?[12,19,24,22,19,15,14,11]:this.mode==='fire'?[12,15,19,14,12,11,7,11]:this.mode==='study'?[19,15,14,11,12,7,11,14]:[0,7,12,11,7,3,2,-1];
   if(n%4===0){const semi=pattern[(n/4)%8];this.tone(root*2**(semi/12),when,3.2,.07,this.mode==='snow'?'sine':'triangle',Math.sin(n)*.55);}
   if(n%8===0){let chord=this.ending===1?[0,7,16]:[0,7,15];for(let j=0;j<chord.length;j++)this.tone(root*2*2**(chord[j]/12),when,beat*4,.033,'sine',(j-1)*.45);}
   if(t>.42&&n%2===0){this.tone(49,when,.24,.1+t*.09,'sine');if(t>.7)this.tone(43,when+.16,.2,.07,'sine');}
   if(t>.68&&n%4===2){this.tone(root*8*2**((n%16<8?1:0)/12),when,1.8,.018+t*.022,'triangle',Math.sin(n)*.6);}
   if((this.mode==='fire'||this.mode==='candle')&&n%3===0)this.tone(230+Math.random()*80,when,.07,.008,'triangle');
  }
 }
}
