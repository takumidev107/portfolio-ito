/**
 * Living landscape: redraws the hero photograph in WebGL2 and brings it to life.
 * Clouds drift, the sun slowly sets and rises again (re-grading the whole sky),
 * mist rolls over the lake, the water ripples and mirrors the light, birds cross
 * the sky, and the pointer (or the odd jumping fish) leaves rings on the water.
 *
 * Regions are described in the photo's own UV space (y grows downwards):
 * the skyline is a hand-measured polyline, the lake starts at WATER_TOP.
 */

export interface LandscapeController { dispose: () => void; }

const IMAGE_ASPECT = 1672 / 941;
const WATER_TOP = .705;
const MAX_RIPPLES = 8;
// Skyline height (image UV) sampled at x = 0, 1/12 ... 1.
const SKYLINE = [.425, .405, .49, .52, .505, .555, .58, .585, .605, .60, .55, .47, .425];

const vertex = `#version 300 es
void main(){
  vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2);
  gl_Position=vec4(p*2.-1.,0.,1.);
}`;

const fragment = `#version 300 es
precision highp float;
uniform sampler2D uImage;
uniform vec2 uRes;
uniform vec2 uPos;
uniform float uAspect;
uniform float uTime;
uniform float uSun;
uniform float uSkyline[13];
uniform vec4 uRipples[${MAX_RIPPLES}];
out vec4 outColor;
const float WATER_TOP=${WATER_TOP};

float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float hash1(float n){return fract(sin(n*91.345)*47453.5453);}
float noise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
const mat2 ROT=mat2(1.6,1.2,-1.2,1.6);
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*noise(p);p=ROT*p;a*=.5;}return v;}
float fbm3(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*noise(p);p=ROT*p;a*=.5;}return v;}

float skyline(float x){
  float s=clamp(x,0.,1.)*12.;
  int i=int(min(floor(s),11.));
  return mix(uSkyline[i],uSkyline[i+1],smoothstep(0.,1.,s-float(i)));
}
// Lake plane: perspective coordinates so waves shrink towards the horizon.
vec2 lake(vec2 uv){
  float z=.05/max(uv.y-.69,.003);
  return vec2((uv.x-.5)*z*4.,z);
}
float segment(vec2 p,vec2 a,vec2 b){
  vec2 pa=p-a,ba=b-a;
  return length(pa-ba*clamp(dot(pa,ba)/dot(ba,ba),0.,1.));
}

void main(){
  vec2 frag=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y);
  // object-fit: cover with the same object-position as the <img>.
  float scale=max(uRes.x/uAspect,uRes.y);
  vec2 drawn=vec2(uAspect,1.)*scale;
  vec2 uv=(frag-(uRes-drawn)*uPos)/drawn;
  float t=uTime;

  float ridge=skyline(uv.x);
  float sky=1.-smoothstep(ridge-.035,ridge+.004,uv.y);
  float water=smoothstep(WATER_TOP,WATER_TOP+.035,uv.y);
  vec4 base=texture(uImage,uv);
  float sat=max(base.r,max(base.g,base.b))-min(base.r,min(base.g,base.b));
  float liquid=water*smoothstep(.055,.13,sat);   // rocks are grey, water is teal

  // Sky: the photo's own clouds breathe and drift a little.
  vec2 p=uv;
  vec2 warp=vec2(fbm3(uv*vec2(3.,7.)+vec2(t*.03,0.)),fbm3(uv*vec2(3.,7.)+vec2(5.2,t*.02)))-.5;
  p+=warp*.007*sky;

  // Water: layered wind waves plus expanding rings.
  vec2 w=lake(uv);
  float wt=t*.55;
  float wave=noise(w*vec2(6.,18.)+vec2(wt*.5,-wt*1.2))*.6+noise(w*vec2(14.,40.)+vec2(-wt*.8,-wt*2.1))*.4-.5;
  float ring=0.;
  for(int i=0;i<${MAX_RIPPLES};i++){
    vec4 r=uRipples[i];
    if(r.w<=0.)continue;
    vec2 rw=lake(r.xy);
    float d=length(w-rw);
    float front=d-r.z*.075;
    ring+=sin(front*420.)*exp(-front*front*2200.)*exp(-r.z*.9)*r.w*smoothstep(0.,.25,r.z);
  }
  float amp=mix(.0007,.0075,smoothstep(WATER_TOP,1.,uv.y));
  p+=vec2(wave*amp+ring*.0045,wave*amp*.45+ring*.003)*liquid;

  vec3 col=texture(uImage,p).rgb;
  col*=1.+(wave*.10+ring*.18)*liquid;

  // Sun: slowly sets behind the far valley and rises again.
  vec2 sun=vec2(.648,mix(.528,.64,uSun));
  vec2 sd=(uv-sun)*vec2(uAspect,1.);
  float d=length(sd);
  float above=clamp((skyline(sun.x)-sun.y+.024)/.05,0.,1.);   // how much of the disc clears the ridge
  float light=mix(.25,1.,above);
  float dusk=smoothstep(.25,1.,uSun);

  // Whole-scene grade: golden while the sun is up, violet as it goes down.
  float nearSun=exp(-d*2.2);
  col*=mix(vec3(1.05,1.,.95),vec3(.80,.77,.97),dusk*(1.-nearSun*.6));

  // Drifting clouds, lit from the sun.
  vec2 cp=uv*vec2(2.4,7.5)+vec2(t*.016,0.);
  float c=fbm(cp+vec2(fbm3(cp*.5+vec2(0.,t*.01))*1.6,0.));
  float cloud=smoothstep(.50,.80,c)*sky*(1.-smoothstep(ridge-.12,ridge-.01,uv.y));
  vec3 cloudCol=mix(vec3(.58,.60,.86),vec3(1.,.70,.62),exp(-d*2.8)*light);
  cloudCol=mix(cloudCol,vec3(.42,.38,.62),dusk*.55);
  float rim=smoothstep(.62,.78,c)-smoothstep(.78,.9,c);
  col=mix(col,cloudCol,cloud*.42);
  col+=vec3(1.,.66,.55)*rim*sky*exp(-d*3.)*light*.18;

  // Glow, disc and light shafts.
  vec3 glowCol=mix(vec3(1.,.70,.45),vec3(1.,.45,.48),dusk);
  float glow=exp(-d*6.5)*.42+exp(-d*24.)*.55;
  col+=glowCol*glow*light*(sky*.75+.25);
  float disc=smoothstep(.026,.021,d)*sky;
  col=mix(col,vec3(1.,.94,.84),disc*above*.92);
  float ang=atan(sd.y,sd.x);
  float shafts=smoothstep(.45,.9,noise(vec2(ang*9.,t*.08)))*exp(-d*2.6)*sky*above;
  col+=glowCol*shafts*.10;

  // Mist rolling over the lake and the feet of the mountains.
  vec2 mp=uv*vec2(3.2,15.)+vec2(t*.028,0.);
  float mist=smoothstep(.38,.82,fbm(mp+vec2(fbm3(mp*.4-t*.02),0.)));
  float band=exp(-pow((uv.y-.665)/.042,2.));
  vec2 mp2=uv*vec2(4.,10.)+vec2(-t*.018,t*.004);
  float mist2=smoothstep(.45,.85,fbm3(mp2))*exp(-pow((uv.y-.60)/.06,2.))*(1.-smoothstep(.25,.55,abs(uv.x-.55)));
  vec3 mistCol=mix(vec3(.80,.79,.93),vec3(1.,.82,.78),exp(-abs(uv.x-sun.x)*4.)*light);
  mistCol*=mix(1.,.78,dusk);
  col=mix(col,mistCol,mist*band*.38+mist2*.22);

  // Sun path and sparkles on the water.
  float width=.025+(uv.y-WATER_TOP)*.30;
  float path=exp(-pow((uv.x-sun.x+wave*.02)/width,2.))*water;
  float sparkle=pow(noise(w*vec2(60.,240.)+vec2(t*.6,-t*2.4)),14.)*2.2;
  col+=glowCol*path*liquid*(.10+sparkle)*light;
  col+=vec3(.75,.9,1.)*pow(noise(w*vec2(90.,300.)-vec2(t,t*3.)),18.)*liquid*.35;

  // A loose flock crosses the sky now and then.
  float aspect=uRes.x/uRes.y;
  vec2 s=frag/uRes.y;
  float cycle=t/26.;
  float k=floor(cycle),f=fract(cycle);
  if(f<.72){
    float bx=mix(-.25,aspect+.35,f/.72);
    float by=.17+hash1(k)*.12;
    float birds=0.;
    for(int i=0;i<7;i++){
      float fi=float(i);
      float side=mod(fi,2.)<.5?-1.:1.;
      vec2 off=vec2(-floor((fi+1.)*.5)*.032-hash1(k*7.+fi)*.015,side*floor((fi+1.)*.5)*.014+hash1(k*3.+fi)*.01);
      vec2 b=vec2(bx,by)+off+vec2(0.,sin(t*1.3+fi*2.1)*.006);
      float size=.0075+hash1(fi+k)*.003;
      float flap=sin(t*(7.+hash1(fi)*3.)+fi*1.7);
      vec2 l=b+vec2(-size,-size*.45*flap-size*.12);
      vec2 r=b+vec2(size,-size*.45*flap-size*.12);
      vec2 lm=b+vec2(-size*.5,-size*.15*flap-size*.25);
      vec2 rm=b+vec2(size*.5,-size*.15*flap-size*.25);
      float dist=min(min(segment(s,b,lm),segment(s,lm,l)),min(segment(s,b,rm),segment(s,rm,r)));
      birds=max(birds,smoothstep(.0014,.0005,dist));
    }
    col=mix(col,vec3(.16,.16,.27),birds*.75*smoothstep(0.,.05,f)*(1.-smoothstep(.66,.72,f)));
  }

  outColor=vec4(col,1.);
}`;

function compile(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type)!;
  gl.shaderSource(shader, source); gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader');
  return shader;
}

function objectPosition(img: HTMLImageElement): [number, number] {
  const words = getComputedStyle(img).objectPosition.split(/\s+/);
  const read = (word = '50%', axis: 0 | 1) => {
    if (word.endsWith('%')) return parseFloat(word) / 100;
    return ({ left: 0, top: 0, center: .5, right: 1, bottom: 1 } as Record<string, number>)[word] ?? (axis ? .5 : .5);
  };
  return [read(words[0], 0), read(words[1], 1)];
}

export function createLivingLandscape(canvas: HTMLCanvasElement, img: HTMLImageElement, hero: HTMLElement): LandscapeController | null {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return null;
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  let program: WebGLProgram;
  try {
    program = gl.createProgram()!;
    gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, vertex));
    gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link');
  } catch (error) {
    console.warn('Living landscape unavailable; the still photograph remains.', error);
    return null;
  }
  gl.useProgram(program);
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  const u = (name: string) => gl.getUniformLocation(program, name);
  const uniforms = {
    res: u('uRes'), pos: u('uPos'), aspect: u('uAspect'), time: u('uTime'), sun: u('uSun'),
    skyline: u('uSkyline'), ripples: u('uRipples'), image: u('uImage'),
  };
  gl.uniform1fv(uniforms.skyline, SKYLINE);
  gl.uniform1f(uniforms.aspect, IMAGE_ASPECT);
  gl.uniform1i(uniforms.image, 0);

  const texture = gl.createTexture();
  let uploadedSrc = '';
  function upload() {
    if (!img.complete || !img.naturalWidth || img.currentSrc === uploadedSrc) return;
    gl!.bindTexture(gl!.TEXTURE_2D, texture);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MIN_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_MAG_FILTER, gl!.LINEAR);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_S, gl!.MIRRORED_REPEAT);
    gl!.texParameteri(gl!.TEXTURE_2D, gl!.TEXTURE_WRAP_T, gl!.MIRRORED_REPEAT);
    gl!.texImage2D(gl!.TEXTURE_2D, 0, gl!.RGBA, gl!.RGBA, gl!.UNSIGNED_BYTE, img);
    uploadedSrc = img.currentSrc;
  }
  img.addEventListener('load', upload);
  upload();

  let quality = 1, position: [number, number] = [.62, .55];
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 1.5) * quality;
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    position = objectPosition(img);
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  // Rings on the water: from the pointer, and from the occasional fish.
  const ripples = new Float32Array(MAX_RIPPLES * 4);
  let nextRipple = 0, lastPointer = { x: -1e4, y: -1e4, at: 0 };
  function addRipple(x: number, y: number, strength: number) {
    ripples.set([x, y, 0, strength], nextRipple * 4);
    nextRipple = (nextRipple + 1) % MAX_RIPPLES;
  }
  function toImage(clientX: number, clientY: number) {
    const rect = canvas.getBoundingClientRect();
    const scale = Math.max(rect.width / IMAGE_ASPECT, rect.height);
    const drawnW = IMAGE_ASPECT * scale, drawnH = scale;
    return { x: (clientX - rect.left - (rect.width - drawnW) * position[0]) / drawnW, y: (clientY - rect.top - (rect.height - drawnH) * position[1]) / drawnH };
  }
  function onPointer(event: PointerEvent) {
    const now = performance.now();
    const moved = Math.hypot(event.clientX - lastPointer.x, event.clientY - lastPointer.y);
    if (moved < 38 && now - lastPointer.at < 260) return;
    const point = toImage(event.clientX, event.clientY);
    if (point.y < WATER_TOP + .02 || point.y > 1 || point.x < 0 || point.x > 1) return;
    lastPointer = { x: event.clientX, y: event.clientY, at: now };
    addRipple(point.x, point.y, event.type === 'pointerdown' ? 1.6 : .8);
  }
  hero.addEventListener('pointermove', onPointer, { passive: true });
  hero.addEventListener('pointerdown', onPointer, { passive: true });

  let visible = true;
  const intersection = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
  intersection.observe(hero);

  const start = performance.now();
  let frame = 0, last = start, fishAt = start + 2500, live = false, slow = 0, disposed = false;
  function render(now: number) {
    frame = requestAnimationFrame(render);
    const dt = Math.min(.1, (now - last) / 1000);
    last = now;
    if (!visible || document.hidden || !uploadedSrc) return;
    // Back off resolution on hardware that struggles; the scene is soft anyway.
    slow = dt > .028 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 45 && quality > .55) { quality -= .15; slow = 0; resize(); }
    if (now > fishAt) {
      addRipple(.08 + Math.random() * .84, WATER_TOP + .04 + Math.random() * .2, .9 + Math.random() * .6);
      fishAt = now + 3500 + Math.random() * 5000;
    }
    for (let i = 0; i < MAX_RIPPLES; i++) if (ripples[i * 4 + 3] > 0) {
      ripples[i * 4 + 2] += dt;
      if (ripples[i * 4 + 2] > 5) ripples[i * 4 + 3] = 0;
    }
    const time = (now - start) / 1000;
    gl!.viewport(0, 0, canvas.width, canvas.height);
    gl!.uniform2f(uniforms.res, canvas.width, canvas.height);
    gl!.uniform2f(uniforms.pos, position[0], position[1]);
    gl!.uniform1f(uniforms.time, time + 40);
    // One sunset-and-return every two minutes, starting with the sun still up.
    gl!.uniform1f(uniforms.sun, .5 - .5 * Math.cos(time * Math.PI * 2 / 120));
    gl!.uniform4fv(uniforms.ripples, ripples);
    gl!.drawArrays(gl!.TRIANGLES, 0, 3);
    if (!live) { live = true; canvas.classList.add('is-live'); }
  }
  frame = requestAnimationFrame(render);

  function lost(event: Event) { event.preventDefault(); cancelAnimationFrame(frame); canvas.classList.remove('is-live'); }
  canvas.addEventListener('webglcontextlost', lost);

  return {
    dispose() {
      if (disposed) return;
      disposed = true;
      cancelAnimationFrame(frame);
      resizeObserver.disconnect(); intersection.disconnect();
      img.removeEventListener('load', upload);
      hero.removeEventListener('pointermove', onPointer); hero.removeEventListener('pointerdown', onPointer);
      canvas.removeEventListener('webglcontextlost', lost);
      gl!.deleteTexture(texture); gl!.deleteProgram(program); gl!.deleteVertexArray(vao);
      canvas.classList.remove('is-live');
    },
  };
}
