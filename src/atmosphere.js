import {LivingScene} from './living-scene.js';
const flames={3:[[.727,.335],[.944,.31]],4:[[.891,.279]],5:[[.345,.55],[.955,.352]],6:[[.947,.351],[.548,.343]],7:[[.041,.54],[.895,.575],[.506,.355]],8:[[.076,.111],[.485,.375],[.843,.331],[.761,.456],[.595,.472],[.644,.507]],9:[[.066,.202],[.315,.384],[.792,.452]],10:[[.043,.245],[.94,.253],[.096,.565],[.959,.538]],11:[[.084,.174],[.562,.40],[.254,.434],[.844,.221]],12:[[.17,.22]],13:[[.425,.324],[.752,.326],[.157,.674],[.387,.463],[.80,.46]],14:[[.083,.18],[.91,.269],[.745,.423],[.40,.423]],15:[[.682,.29]],16:[[.111,.148],[.864,.35],[.5,.468]],17:[[.131,.293],[.565,.085]],18:[[.861,.601],[.831,.666],[.107,.309]],19:[[.685,.235],[.196,.303],[.089,.363]],20:[[.956,.233],[.336,.399],[.624,.402]],21:[[.43,.337],[.765,.405],[.836,.457]],22:[[.607,.234]],23:[[.28,.392]],24:[[.13,.609],[.759,.572],[.854,.644],[.159,.656]]};
export class Atmosphere {
 constructor(canvas){this.canvas=canvas;this.ctx=canvas.getContext('2d');this.mode='snow';this.lights=[];this.active=true;this.tension=.06;this.last=0;this.particles=Array.from({length:190},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2+.5,s:Math.random()*.7+.3,phase:Math.random()*6.28}));this.frames=0;this.time=0;this.resize();addEventListener('resize',()=>this.resize());requestAnimationFrame(t=>this.frame(t));}
 resize(){this.w=innerWidth;this.h=innerHeight;this.dpr=Math.min(devicePixelRatio,1.75);this.canvas.width=this.w*this.dpr;this.canvas.height=this.h*this.dpr;this.ctx.setTransform(this.dpr,0,0,this.dpr,0,0);}
 scene(image,room){if(!this.living)this.living=new LivingScene();this.living.setImage(image,room,this.time);this.room=room;}
 notice(text,turn,room){this.living?.leave(room);return this.living?.notify(text,turn,room,this.time);}
 set(mode,lights=[],tension=.06,flags={}){this.mode=mode;this.lights=lights;this.tension=tension;this.flags=flags;}
 point(x,y){const sw=1672,sh=941,scale=Math.max(this.w/sw,this.h/sh);return [(this.w-sw*scale)/2+x*sw*scale,(this.h-sh*scale)*.42+y*sh*scale];}
 frame(ms){let dt=Math.min(.045,(ms-this.last)/1000||.016);this.last=ms;this.time+=dt;this.frames++;const c=this.ctx,w=this.w,h=this.h,t=this.time;c.clearRect(0,0,w,h);
  if(!document.hidden)this.living?.draw(c,w,h,t,this.active);
  if(this.active&&!document.hidden){
   let snow=this.mode==='snow',count=snow?190:65;
   for(let i=0;i<count;i++){let p=this.particles[i];p.y+=dt*(snow?.035:.004)*p.s;p.x+=dt*(snow?.009:.002)*Math.sin(t*.4+p.phase);if(p.y>1.03){p.y=-.03;p.x=Math.random();}if(p.x>1.03)p.x=-.03;if(p.x<-.03)p.x=1.03;let x=p.x*w+Math.sin(t*.6+p.phase)*12,y=p.y*h;c.beginPath();c.fillStyle=snow?`rgba(225,239,255,${.18+p.s*.4})`:`rgba(215,199,162,${.08+p.s*.1})`;c.ellipse(x,y,p.r*(snow?1:.45),p.r*(snow?1.25:.45),0,0,6.28);c.fill();}
   c.globalCompositeOperation='screen';
   for(let i=0;i<this.lights.length;i++){let [x,y]=this.point(...this.lights[i]);let pulse=.75+.13*Math.sin(t*7+i*2)+.08*Math.sin(t*12.8+i),radius=(this.mode==='fire'?90:42)*pulse;
    let g=c.createRadialGradient(x,y,0,x,y,radius);g.addColorStop(0,`rgba(255,166,54,${.15*pulse})`);g.addColorStop(.25,'rgba(235,111,25,.055)');g.addColorStop(1,'rgba(180,80,20,0)');c.fillStyle=g;c.fillRect(x-radius,y-radius,radius*2,radius*2);
    for(let k=0;k<7;k++){let a=(t*(.27+k*.017)+k*.31+i*.19)%1,ex=x+Math.sin(t*2+k)*a*15,ey=y-a*(this.mode==='fire'?100:48);c.fillStyle=`rgba(255,${120+Math.floor(k*14)},55,${(1-a)*.55})`;c.fillRect(ex,ey,1+k%2,2);}
   }
   for(const [i,p] of (flames[this.room]||[]).entries()){const [x,y]=this.point(...p),s=Math.min(w/1440,h/900),sway=Math.sin(t*9+i*2)*3+Math.sin(t*17+i)*1.2,fh=(14+Math.sin(t*12+i)*3)*s; c.save();c.translate(x,y+5*s);c.beginPath();c.moveTo(-4*s,0);c.bezierCurveTo(-8*s,-fh*.4,sway*s,-fh*.75,sway*s,-fh);c.bezierCurveTo(3*s,-fh*.65,8*s,-fh*.4,4*s,0);c.closePath();let flame=c.createLinearGradient(0,0,0,-fh);flame.addColorStop(0,'rgba(255,245,175,.8)');flame.addColorStop(.5,'rgba(255,179,51,.9)');flame.addColorStop(1,'rgba(247,82,10,.05)');c.fillStyle=flame;c.fill();c.fillStyle='rgba(255,253,218,.9)';c.beginPath();c.ellipse(0,-fh*.16,1.8*s,fh*.25,Math.sin(t*11+i)*.15,0,6.28);c.fill();c.restore();}
   let fog=c.createLinearGradient(0,h*.53,0,h);fog.addColorStop(0,'rgba(130,160,180,0)');fog.addColorStop(.6,`rgba(130,160,180,${.025+.012*Math.sin(t*.15)})`);fog.addColorStop(1,'rgba(130,160,180,0)');c.fillStyle=fog;c.fillRect(0,h*.53,w,h*.47);
   if(this.mode==='mirror'||this.mode==='prison'){let [x,y]=this.point(.57,.49);let g=c.createRadialGradient(x,y,0,x,y,w*.29);g.addColorStop(0,`rgba(100,155,245,${.07+.025*Math.sin(t*1.5)})`);g.addColorStop(1,'rgba(70,110,220,0)');c.fillStyle=g;c.fillRect(0,0,w,h);}
   if(this.mode==='ritual'&&this.flags.voice>=2&&!this.flags.won){let [x,y]=this.point(.54,.79);for(let i=0;i<26;i++){let a=i/26*6.28+t*.22,rx=w*.15,ry=h*.035;c.fillStyle=`rgba(150,183,255,${.25+.22*Math.sin(t*3+i)})`;c.beginPath();c.arc(x+Math.cos(a)*rx,y+Math.sin(a)*ry-Math.sin(t+i)*5,1.5,0,6.28);c.fill();}}
   c.globalCompositeOperation='source-over';
  }
  requestAnimationFrame(n=>this.frame(n));
 }
}
