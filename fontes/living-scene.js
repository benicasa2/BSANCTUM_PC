// Movimento localizado: os interiores continuam sem ceu ou paisagens externas.
const outdoor={
 1:{sky:[[.24,0],[.83,0],[.8,.14],[.73,.22],[.65,.24],[.57,.16],[.51,.19],[.46,.15],[.4,.25],[.34,.17]],trees:[[[0,0],[.23,0],[.24,.65],[0,.76]],[[.27,.03],[.35,.02],[.43,.61],[.25,.62]],[[.88,0],[1,0],[1,.83],[.83,.71]]]},
 2:{sky:[[.52,0],[.94,0],[.91,.14],[.85,.19],[.8,.13],[.75,.04],[.71,.09],[.64,.11],[.57,.18],[.53,.1]],trees:[[[0,0],[.47,0],[.52,.58],[0,.54]],[[.79,.26],[.9,.24],[1,.84],[.73,.84]]]},
 3:{sky:[[.17,0],[.54,0],[.51,.21],[.46,.14],[.43,.16],[.38,.24],[.3,.26],[.28,.22],[.21,.28]],trees:[[[0,0],[.15,0],[.2,.56],[0,.6]],[[.53,0],[1,0],[1,.65],[.54,.43]]]},
 4:{sky:[[.05,0],[.43,0],[.4,.09],[.35,.07],[.31,.12],[.28,.12],[.23,.03],[.2,.1],[.15,.14],[.11,.12]],trees:[[[0,0],[.065,0],[.13,.62],[0,.76]],[[.07,.26],[.13,.22],[.18,.64],[.07,.65]]]}
};
const portals={7:{cx:.635,cy:.45,rx:.09,ry:.345},8:{cx:.264,cy:.435,rx:.061,ry:.34}};
function polygon(ctx,points,w,h){ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x*w,y*h):ctx.moveTo(x*w,y*h));ctx.closePath();}
function smooth(x){return x*x*(3-2*x);}
function noise(x,y,seed){const x0=Math.floor(x),y0=Math.floor(y),u=smooth(x-x0),v=smooth(y-y0);const hash=(a,b)=>{let q=Math.sin(a*127.1+b*311.7+seed)*43758.5453;return q-Math.floor(q);};return (hash(x0,y0)*(1-u)+hash(x0+1,y0)*u)*(1-v)+(hash(x0,y0+1)*(1-u)+hash(x0+1,y0+1)*u)*v;}
export class LivingScene {
 constructor(){this.room=0;this.image=null;this.layers=[];this.readyAt=0;this.event=null;this.appearances=0;this.lastNotice='';this.monk=new Image();this.monk.src=new URL('./assets/effects/monk.png',location.href).href;this.clouds=this.makeClouds();this.stats={cloudFrames:0,treeFrames:0,portalFrames:0,monkFrames:0};}
 makeClouds(){const cv=document.createElement('canvas');cv.width=768;cv.height=192;const ctx=cv.getContext('2d'),im=ctx.createImageData(cv.width,cv.height);for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++){let n=0;for(let k=0;k<4;k++){let f=2**k;n+=noise(x/150*f,y/80*f,31+k)*(.55/2**k);}let a=Math.max(0,(n-.35)*140)*Math.sin(Math.PI*y/cv.height)**2;let i=(y*cv.width+x)*4;im.data[i]=171;im.data[i+1]=189;im.data[i+2]=211;im.data[i+3]=a;}ctx.putImageData(im,0,0);return cv;}
 setImage(image,room,time){this.image=image;this.room=room;this.readyAt=time;this.layers=[];const spec=outdoor[room];if(!spec)return;this.cloudFrame=document.createElement('canvas');this.cloudFrame.width=960;this.cloudFrame.height=Math.round(960*image.naturalHeight/image.naturalWidth);this.skyMask=document.createElement('canvas');this.skyMask.width=this.cloudFrame.width;this.skyMask.height=this.cloudFrame.height;const mask=this.skyMask.getContext('2d');mask.filter='blur(16px)';polygon(mask,spec.sky,this.skyMask.width,this.skyMask.height);mask.fill();for(const points of spec.trees){const cv=document.createElement('canvas');cv.width=image.naturalWidth;cv.height=image.naturalHeight;const ctx=cv.getContext('2d');ctx.drawImage(image,0,0);ctx.globalCompositeOperation='destination-in';ctx.filter='blur(5px)';polygon(ctx,points,cv.width,cv.height);ctx.fill();this.layers.push(cv);}}
 leave(room){if(room!==this.room)this.event=null;}
 notify(text,turn,room,time){const key=turn+':'+text;if(key===this.lastNotice)return false;this.lastNotice=key;if(!/\bum\s+(?:vulto|monge\s+encapuzado)\b/i.test(text))return false;this.event={start:time,room,duration:9};this.appearances++;return true;}
 // Usa a mesma geometria cover da imagem de fundo para alinhar os recortes.
 geometry(w,h){const iw=this.image?.naturalWidth||1672,ih=this.image?.naturalHeight||941,s=Math.max(w/iw,h/ih);return {x:(w-iw*s)/2,y:(h-ih*s)*.42,w:iw*s,h:ih*s};}
 draw(ctx,w,h,t,active){if(!this.image)return;const g=this.geometry(w,h),spec=outdoor[this.room];ctx.save();ctx.translate(g.x,g.y);
  if(active&&spec){const opacity=Math.min(1,Math.max(0,(t-this.readyAt)/1.8));ctx.globalAlpha=opacity;
   // Copias mascaradas do proprio pinheiro: copas se curvam e a base fica firme.
   for(let n=0;n<this.layers.length;n++){const layer=this.layers[n],step=12;for(let y=0;y<g.h;y+=step){let top=1-y/g.h,wind=Math.sin(t*.92+n*1.7)+.32*Math.sin(t*2.1+n);let dx=wind*5.5*top*top;let sy=y/g.h*layer.height,sh=Math.min(step,g.h-y)/g.h*layer.height;ctx.drawImage(layer,0,sy,layer.width,sh,dx,y,g.w,Math.min(step+.4,g.h-y));}}this.stats.treeFrames++;
   const cloud=this.cloudFrame,cc=cloud.getContext('2d');cc.clearRect(0,0,cloud.width,cloud.height);const cw=cloud.width*.85,ch=cloud.height*.27,shift=(t*cloud.width*.009)%cw;for(let k=-1;k<3;k++)cc.drawImage(this.clouds,k*cw+shift,-cloud.height*.025,cw,ch);cc.globalCompositeOperation='destination-in';cc.drawImage(this.skyMask,0,0);cc.globalCompositeOperation='source-over';ctx.globalAlpha=opacity*.85;ctx.drawImage(cloud,0,0,g.w,g.h);this.stats.cloudFrames++;
  }
  if(active&&portals[this.room]){const p=portals[this.room],x=p.cx*g.w,y=p.cy*g.h,rx=p.rx*g.w,ry=p.ry*g.h;ctx.save();ctx.globalCompositeOperation='screen';ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.clip();let glow=ctx.createRadialGradient(x,y,rx*.2,x,y,ry);glow.addColorStop(0,'rgba(60,140,255,.02)');glow.addColorStop(1,`rgba(75,170,255,${.14+.05*Math.sin(t*2.2)})`);ctx.fillStyle=glow;ctx.fillRect(x-rx,y-ry,rx*2,ry*2);
   for(let i=0;i<70;i++){let a=i/70*Math.PI*2+t*(.12+i%3*.025),r=.7+.25*Math.sin(t*.8+i*1.6);let px=x+Math.cos(a)*rx*r,py=y+Math.sin(a)*ry*r;cStar(ctx,px,py,1+1.7*(.5+.5*Math.sin(t*3+i)),.25+.6*(.5+.5*Math.sin(t*4+i)));}for(let j=0;j<5;j++){ctx.strokeStyle=`rgba(95,185,255,${.04+.04*Math.sin(t*2+j)})`;ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(x+Math.sin(t+j)*rx*.14,y,rx*(.6+j*.08),ry*(.66+j*.06),Math.sin(t*.6+j)*.06,0,Math.PI*2);ctx.stroke();}ctx.restore();this.stats.portalFrames++;
  }
  ctx.restore();this.drawMonk(ctx,w,h,t,active);
 }
 drawMonk(ctx,w,h,t,active){const e=this.event;if(!e)return;const age=t-e.start;if(age>e.duration){this.event=null;return;}if(!this.monk.complete||!this.monk.naturalWidth)return;const p=age/e.duration,alpha=active?Math.min(1,age/1.3,(e.duration-age)/2):.8;const height=h*.62,width=height*this.monk.naturalWidth/this.monk.naturalHeight,x=w*(active?.57+p*.14:.64)-width/2,y=h*.82-height+(active?Math.sin(age*2.5)*2:0);ctx.save();ctx.globalAlpha=Math.max(0,alpha)*.91;ctx.drawImage(this.monk,x,y,width,height);ctx.restore();this.stats.monkFrames++;}
}
function cStar(ctx,x,y,r,a){ctx.fillStyle=`rgba(159,218,255,${a})`;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();ctx.fillStyle=`rgba(205,237,255,${a*.5})`;ctx.fillRect(x-r*2.2,y-.4,r*4.4,.8);}
