import {spring} from './spring.js';
import {PressureField} from './pressure-field.js';
export function createCloth(canvas,state){
 const gl=canvas.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:true});
 if(!gl)return()=>{};
 const vertex='attribute vec2 position; varying vec2 uv; void main(){uv=position*.5+.5;gl_Position=vec4(position,0.,1.);}';
 const fragment=`precision highp float;
 varying vec2 uv; uniform sampler2D image; uniform sampler2D pressureMap; uniform float displacementScale; uniform vec2 viewport; uniform vec2 cover; uniform float velocity; uniform float time; uniform vec2 releasePoint; uniform float releaseAge;
 void main(){
  float center=texture2D(pressureMap,uv).r;
  vec2 gradient=(texture2D(pressureMap,uv).ba*255.-128.)/127.;
  vec2 p=uv-gradient*displacementScale/viewport;
  float breath=sin(time*.6283)*.0007;
  p.y=.5+(p.y-.5)*(1.+velocity*.013+breath);
  p+=vec2(sin(p.y*5.+time*.2),cos(p.x*4.+time*.15))*breath;
  vec3 color=texture2D(image,clamp((p-.5)*cover+.5,.001,.999)).rgb;
  float light=-dot(gradient,normalize(vec2(-1.,1.)));
  float folds=(texture2D(pressureMap,uv).g*2.-1.)*.105;
  float distanceFromRelease=length((uv-releasePoint)*viewport);
  float wavePosition=(distanceFromRelease-(110.+releaseAge*250.))/24.;
  float wave=wavePosition*exp(-wavePosition*wavePosition)*.16*exp(-releaseAge*2.8)*step(0.,releaseAge)*step(releaseAge,1.6);
  float shade=clamp(min(light,0.)*.42+max(light,0.)*.168-center*.045+folds+wave,-.42,.168);
  color*=1.+shade;
  gl_FragColor=vec4(color,1.);
 }`;
 const shaders=[],textures=[];let program,buffer,observer,raf=0,disposed=false,visible=true,ready=false,last=0,source='',field,viewport={width:1,height:1};
 let releaseAge=10,releasePoint={x:.5,y:.5};
 let held=false,pending=[],previous=null,elapsed=0,automaticDone=Boolean(state.clothIntroduced);
 const hero=canvas.closest('.hero'),fallback=hero.querySelector('img'),speed=spring(0);
 function compile(type,source){const shader=gl.createShader(type);shaders.push(shader);gl.shaderSource(shader,source);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Shader compile failed');return shader;}
 function texture(unit){const t=gl.createTexture();textures.push(t);gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);return t;}
 let imageTexture,pressureTexture;
 try{
  program=gl.createProgram();gl.attachShader(program,compile(gl.VERTEX_SHADER,vertex));gl.attachShader(program,compile(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Shader link failed');gl.useProgram(program);
  buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const attr=gl.getAttribLocation(program,'position');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,2,gl.FLOAT,false,0,0);
  imageTexture=texture(0);pressureTexture=texture(1);gl.uniform1i(gl.getUniformLocation(program,'image'),0);gl.uniform1i(gl.getUniformLocation(program,'pressureMap'),1);
 }catch{cleanup();return()=>{};}
 const u=Object.fromEntries(['displacementScale','viewport','cover','velocity','time','releasePoint','releaseAge'].map(n=>[n,gl.getUniformLocation(program,n)]));
 function resize(){
  viewport={width:canvas.clientWidth,height:canvas.clientHeight};const dpr=Math.min(2,devicePixelRatio);canvas.width=Math.round(viewport.width*dpr);canvas.height=Math.round(viewport.height*dpr);gl.viewport(0,0,canvas.width,canvas.height);
  const mobile=viewport.width<=900;field=new PressureField(mobile?96:128,mobile?160:72);previous=null;pending=[];
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,pressureTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,field.width,field.height,0,gl.RGBA,gl.UNSIGNED_BYTE,field.encode(viewport.width,viewport.height));load();
 }
 function load(){const src=fallback.currentSrc||fallback.src;if(!fallback.complete||!fallback.naturalWidth||src===source)return;source=src;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,imageTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);try{gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,fallback);ready=true;start();}catch{ready=false;canvas.classList.remove('is-ready');}}
 function draw(now){
  raf=0;if(disposed||!visible||document.hidden||!ready)return;
  const dt=Math.min(.05,(now-last)/1000||.016);last=now;elapsed+=dt;releaseAge+=dt;field.decay(dt);
  if(!automaticDone&&elapsed>1.63){const p=viewport.width<=900?{x:.53,y:.3}:{x:.76,y:.45};field.stroke(p,p,dt,viewport.width,viewport.height,true);automaticDone=true;state.clothIntroduced=true;}
  if(pending.length){for(const p of pending){field.stroke(previous||p,p,dt,viewport.width,viewport.height,held);previous=p;}pending=[];}
  else if(held&&previous)field.stroke(previous,previous,dt,viewport.width,viewport.height,true);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,pressureTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,field.width,field.height,gl.RGBA,gl.UNSIGNED_BYTE,field.encode(viewport.width,viewport.height));
  speed.target=Math.max(-1,Math.min(1,state.velocity/35));const a=viewport.width/viewport.height,ia=fallback.naturalWidth/fallback.naturalHeight;
  gl.uniform2f(u.cover,ia>a?a/ia:1,ia>a?1:ia/a);gl.uniform1f(u.displacementScale,field.displacementScale);gl.uniform2f(u.viewport,viewport.width,viewport.height);gl.uniform1f(u.velocity,speed.step(dt));gl.uniform1f(u.time,elapsed);gl.uniform2f(u.releasePoint,releasePoint.x,releasePoint.y);gl.uniform1f(u.releaseAge,releaseAge);gl.drawArrays(gl.TRIANGLES,0,6);canvas.classList.add('is-ready');raf=requestAnimationFrame(draw);
 }
 function start(){if(!raf&&!disposed&&visible&&!document.hidden&&ready){last=performance.now();raf=requestAnimationFrame(draw);}}
 function point(e){const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)/r.width,y:1-(e.clientY-r.top)/r.height};}
 function move(e){if(e.pointerType!=='touch'&&(e.pointerType==='mouse'||held))pending.push(point(e));}
 function down(e){if(e.pointerType==='touch'||e.target?.closest('.hero-content'))return;if(e.pointerType){if(e.button!==0)return;e.preventDefault();hero.classList.add('is-cloth-dragging');}held=true;pending.push(point(e));}
 function up(e){if(e?.pointerType==='touch')return;if(held&&previous){releasePoint={...previous};releaseAge=0;}held=false;hero.classList.remove('is-cloth-dragging');}
 function leave(e){if(e?.pointerType==='touch')return;up();previous=null;}
 // Passive touch events continue the trail when native panning cancels pointer events.
 function touchStart(e){if(e.touches.length)down(e.touches[0]);}
 function touchMove(e){if(held&&e.touches.length)pending.push(point(e.touches[0]));}
 function visibility(){if(document.hidden){cancelAnimationFrame(raf);raf=0;}else start();}
 function lost(e){e.preventDefault();ready=false;canvas.classList.remove('is-ready');cancelAnimationFrame(raf);raf=0;}
 observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{cancelAnimationFrame(raf);raf=0;}},{threshold:0});observer.observe(hero);
 hero.addEventListener('touchstart',touchStart,{passive:true});hero.addEventListener('touchmove',touchMove,{passive:true});window.addEventListener('touchend',leave,{passive:true});window.addEventListener('touchcancel',leave,{passive:true});hero.addEventListener('pointermove',move,{passive:true});hero.addEventListener('pointerdown',down);hero.addEventListener('pointerleave',leave,{passive:true});window.addEventListener('pointerup',up,{passive:true});window.addEventListener('pointercancel',leave,{passive:true});window.addEventListener('resize',resize);fallback.addEventListener('load',load);document.addEventListener('visibilitychange',visibility);canvas.addEventListener('webglcontextlost',lost);resize();
 function cleanup(){disposed=true;hero.classList.remove('is-cloth-dragging');cancelAnimationFrame(raf);observer?.disconnect();canvas.classList.remove('is-ready');hero.removeEventListener('touchstart',touchStart);hero.removeEventListener('touchmove',touchMove);window.removeEventListener('touchend',leave);window.removeEventListener('touchcancel',leave);hero.removeEventListener('pointermove',move);hero.removeEventListener('pointerdown',down);hero.removeEventListener('pointerleave',leave);window.removeEventListener('pointerup',up);window.removeEventListener('pointercancel',leave);window.removeEventListener('resize',resize);fallback.removeEventListener('load',load);document.removeEventListener('visibilitychange',visibility);canvas.removeEventListener('webglcontextlost',lost);shaders.forEach(s=>gl.deleteShader(s));textures.forEach(t=>gl.deleteTexture(t));if(buffer)gl.deleteBuffer(buffer);if(program)gl.deleteProgram(program);}
 return cleanup;
}
