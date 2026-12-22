// The canvas paints opaque plaster. Photographs and content are separate, higher layers.
const stops=[[9,[242,244,243]],[12,[244,243,239]],[15,[244,243,239]],[17,[244,239,230]],[17.5,[244,237,225]],[18,[243,230,211]]];
export function wallColor(hour){
  const h=Math.max(9,Math.min(18,hour));let i=0;while(i<stops.length-2&&h>stops[i+1][0])i++;
  const [a,x]=stops[i],[b,y]=stops[i+1],p=(h-a)/(b-a);return x.map((n,k)=>Math.round(n+(y[k]-n)*p));
}
export function createShadows(canvas,{quiet=false,hour:initialHour=9}={}){
  const ctx=canvas?.getContext('2d',{alpha:false});
  if(!ctx){document.body.classList.add('static-day');return {setHour(){},setShelter(){},destroy(){document.body.classList.remove('static-day');}};}
  const canopy=document.createElement('canvas'),shade=canopy.getContext('2d'),density=document.createElement('canvas'),mask=density.getContext('2d');
  const openings=document.createElement('canvas'),glow=openings.getContext('2d');
  const sprites=[],born=performance.now();let w=0,h=0,res=1,mobile=false,hour=initialHour,shelter=0,wind=0,frame=0,last=0,dead=false,previous=null;
  function texture(img,blur,size){const c=document.createElement('canvas');c.width=size;c.height=Math.round(size*img.naturalHeight/img.naturalWidth);const g=c.getContext('2d');g.filter=`blur(${blur}px)`;g.drawImage(img,8,8,c.width-16,c.height-16);return c;}
  ['leaf-keyaki','leaf-maple','leaf-cluster'].forEach((name,i)=>{const img=new Image();img.onload=()=>{if(!dead)sprites[i]=[texture(img,1,900),texture(img,5,500),texture(img,11,350)];};img.src=`./images/${name}.webp`;});
  const fleck=document.createElement('canvas');fleck.width=fleck.height=128;
  const f=fleck.getContext('2d'),light=f.createRadialGradient(64,64,0,64,64,64);
  light.addColorStop(0,'#fffdf7');light.addColorStop(.3,'#fffdf7e8');light.addColorStop(1,'#fffdf700');f.fillStyle=light;f.fillRect(0,0,128,128);
  function resize(){
    w=innerWidth;h=innerHeight;mobile=w<=700;res=Math.min(1.5,Math.max(.8,devicePixelRatio*.8));
    for(const c of [canvas,canopy,density,openings]){c.width=Math.round(w*res);c.height=Math.round(h*res);}
    mask.setTransform(res,0,0,res,0,0);mask.fillStyle='#fff';mask.fillRect(0,0,w,h);mask.globalCompositeOperation='destination-out';
    const g=mask.createRadialGradient(w*.35,h*.43,0,w*.35,h*.43,w*.58);
    g.addColorStop(0,'#0009');g.addColorStop(.5,'#0005');g.addColorStop(1,'#0000');mask.fillStyle=g;mask.fillRect(0,0,w,h);mask.globalCompositeOperation='source-over';
  }
  const move=e=>{const now=performance.now();if(previous&&!quiet)wind=Math.min(1,wind+Math.hypot(e.clientX-previous.x,e.clientY-previous.y)/Math.max(16,now-previous.t)*.02);previous={x:e.clientX,y:e.clientY,t:now};};
  function draw(now){
    if(dead||document.hidden)return;frame=requestAnimationFrame(draw);const interval=1000/(mobile?30:40);if(now-last<interval)return;last=now-(now-last)%interval;
    const t=(now-born)/1000,away=Math.abs(hour-13)/5,angle=(hour-13)*.085,length=.76+away*.55;
    const breeze=(quiet?.18:1)*(.75+Math.pow((Math.sin(t*.83)+1)/2,5)*.6+wind);wind*=.95;
    shade.setTransform(res,0,0,res,0,0);shade.clearRect(0,0,w,h);
    // Reflected, differently blurred branches merge into one canopy. Only two edges are sharp.
    const branches=mobile?[[1.3,-.2,0,.8,.12,1,0],[-.24,1.2,1,.8,-1.25,1,1],[.68,-.2,2,1.2,.05,1,1]]:[[1.3,-.2,0,.75,.1,1,0],[-.12,1.23,1,.55,-1.3,1,1],[1.13,.18,2,.74,.25,-1,1],[.52,-.25,2,.78,.08,1,0],[1.16,1.03,1,.71,2.4,-1,2]];
    branches.forEach(([x,y,index,size,rotation,flip,depth],i)=>{
      const tile=sprites[index]?.[depth];if(!tile)return;const width=(mobile?w*1.35:Math.min(w,1600))*size;
      const slow=Math.sin(t*.57+i)*.035,flutter=(Math.sin(t*3.7+i*1.8)*.04+Math.sin(t*5.1+i)*.018)*breeze;
      shade.save();shade.translate(w*x+Math.sin(t*2.2+i)*18*breeze,h*y+Math.sin(t*1.9+i)*10*breeze);shade.rotate(rotation+angle+slow+flutter);shade.transform(flip,0,angle*.3,length,0,0);
      shade.globalAlpha=depth===2?.8:1;shade.drawImage(tile,index===1?0:-width,0,width,width*tile.height/tile.width);shade.restore();
    });
    shade.globalCompositeOperation='destination-in';shade.drawImage(density,0,0,w,h);
    // Tint the union once: overlapping silhouettes never multiply their darkness.
    shade.globalCompositeOperation='source-in';shade.fillStyle=hour>17?'#75634f':'#3f5463';shade.fillRect(0,0,w,h);shade.globalCompositeOperation='source-over';
    const color=wallColor(hour);ctx.setTransform(res,0,0,res,0,0);ctx.globalAlpha=1;ctx.fillStyle=`rgb(${color})`;ctx.fillRect(0,0,w,h);
    ctx.globalAlpha=quiet?.11:Math.min(.27,.245+shelter*.025);ctx.drawImage(canopy,0,0,w,h);ctx.globalAlpha=1;
    const spots=mobile?[[.94,.25],[.10,.86],[.90,.66]]:[[.91,.19],[.97,.42],[.86,.68],[.08,.81],[.18,.94]];
    glow.setTransform(res,0,0,res,0,0);glow.clearRect(0,0,w,h);
    spots.forEach(([x,y],i)=>{const r=(mobile?24:45)+(i%2)*14;glow.save();glow.translate(w*x+Math.sin(t*3.7+i)*12*breeze,h*y+Math.cos(t*2.2+i)*8*breeze);glow.rotate(angle+.3);glow.scale(1,.6);glow.drawImage(fleck,-r,-r,r*2,r*2);glow.restore();});
    glow.globalCompositeOperation='destination-in';glow.drawImage(canopy,0,0,w,h);glow.globalCompositeOperation='source-over';ctx.globalAlpha=quiet?.18:.85;ctx.drawImage(openings,0,0,w,h);ctx.globalAlpha=1;
    canvas.dataset.frames=String(Number(canvas.dataset.frames||0)+1);canvas.dataset.hour=hour.toFixed(2);
  }
  const visibility=()=>{cancelAnimationFrame(frame);if(!document.hidden&&!dead){last=performance.now();frame=requestAnimationFrame(draw);}};
  resize();frame=requestAnimationFrame(draw);addEventListener('resize',resize);addEventListener('pointermove',move,{passive:true});document.addEventListener('visibilitychange',visibility);
  return {setHour(value){hour=value;},setShelter(value){shelter=value;},destroy(){dead=true;cancelAnimationFrame(frame);removeEventListener('resize',resize);removeEventListener('pointermove',move);document.removeEventListener('visibilitychange',visibility);}};
}
export function mountQuietWall(hour){
  const media=matchMedia('(prefers-reduced-motion: reduce)');let shadow;
  const start=()=>{shadow?.destroy();document.body.classList.toggle('reduced-day',media.matches);document.documentElement.style.setProperty('--wall',`rgb(${wallColor(hour)})`);shadow=media.matches?null:createShadows(document.querySelector('#leaf-shadows'),{quiet:true,hour});};
  start();media.addEventListener('change',start);
  return ()=>{shadow?.destroy();media.removeEventListener('change',start);document.body.classList.remove('reduced-day');document.documentElement.style.removeProperty('--wall');};
}
