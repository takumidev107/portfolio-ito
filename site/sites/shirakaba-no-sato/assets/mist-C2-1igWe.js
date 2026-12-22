const P=`attribute vec2 aPos;
varying vec2 vUv;
void main() { vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,R=r=>`precision mediump float;
varying vec2 vUv;
uniform float uTime;
uniform float uAspect;
uniform float uDensity;
uniform float uDrift;
uniform vec3 uPointer;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5; mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < ${r}; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
void main() {
  vec2 uv = vUv;
  vec2 p = vec2(uv.x * uAspect, uv.y) * 1.9;
  float t = uTime * 0.03;
  p.y -= t * 1.7 + uDrift * 0.55;
  p.x += sin(t * 0.8) * 0.4 + t * 0.35;
  vec2 q = vec2(fbm(p + vec2(0.0, t)), fbm(p + vec2(5.2, 1.3) - t * 0.6));
  float f = fbm(p + 1.9 * q);
  float rise = mix(0.3, 1.0, smoothstep(1.05, 0.1, uv.y));
  float d = smoothstep(0.44, 0.88, f) * rise * uDensity;
  vec2 dp = (uv - uPointer.xy) * vec2(uAspect, 1.0);
  d *= 1.0 - uPointer.z * smoothstep(0.3, 0.0, length(dp)) * 0.8;
  vec3 col = mix(vec3(0.84, 0.87, 0.84), vec3(0.98, 0.97, 0.93), f);
  gl_FragColor = vec4(col * d, d);
}`,A={dense:.85,light:.5};function E(r,f,t){const e=r.createShader(f);if(r.shaderSource(e,t),r.compileShader(e),!r.getShaderParameter(e,r.COMPILE_STATUS))throw new Error(r.getShaderInfoLog(e)||"shader");return e}function S(r,{compact:f}){const t=document.createElement("canvas");t.className="mist-canvas",t.setAttribute("aria-hidden","true");const e=t.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"low-power"});if(!e)return null;const i=e.createProgram();if(e.attachShader(i,E(e,e.VERTEX_SHADER,P)),e.attachShader(i,E(e,e.FRAGMENT_SHADER,R(f?4:5))),e.linkProgram(i),!e.getProgramParameter(i,e.LINK_STATUS))return null;e.useProgram(i);const m=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,m),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);const v=e.getAttribLocation(i,"aPos");e.enableVertexAttribArray(v),e.vertexAttribPointer(v,2,e.FLOAT,!1,0,0);const n=Object.fromEntries(["uTime","uAspect","uDensity","uDrift","uPointer"].map(a=>[a,e.getUniformLocation(i,a)]));e.uniform1f(n.uDensity,A[r.dataset.mist]??A.light),r.querySelector(".band-media")?.after(t);const u=Math.min(window.devicePixelRatio||1,1.5)*(f?.35:.5);let c=1;const l=()=>{const{width:a,height:s}=r.getBoundingClientRect();!a||!s||(t.width=Math.max(1,Math.round(a*u)),t.height=Math.max(1,Math.round(s*u)),c=a/s,e.viewport(0,0,t.width,t.height))};l();const h=new ResizeObserver(l);h.observe(r);const o={x:.5,y:.5,z:0,tx:.5,ty:.5,tz:0},p=a=>{const s=r.getBoundingClientRect();o.tx=(a.clientX-s.left)/s.width,o.ty=1-(a.clientY-s.top)/s.height,o.tz=1},d=()=>{o.tz=0};f||(r.addEventListener("pointermove",p),r.addEventListener("pointerleave",d));let g=!1;const x=a=>{a.preventDefault(),g=!0,t.remove()};t.addEventListener("webglcontextlost",x);const y=Math.random()*100;let w=!1;return{draw(a){if(g)return;const s=r.getBoundingClientRect();o.x+=(o.tx-o.x)*.06,o.y+=(o.ty-o.y)*.06,o.z+=(o.tz-o.z)*.04,e.uniform1f(n.uTime,a/1e3+y),e.uniform1f(n.uAspect,c),e.uniform1f(n.uDrift,s.top/window.innerHeight),e.uniform3f(n.uPointer,o.x,o.y,o.z),e.drawArrays(e.TRIANGLE_STRIP,0,4),w||(w=!0,t.classList.add("is-ready"))},dispose(){h.disconnect(),r.removeEventListener("pointermove",p),r.removeEventListener("pointerleave",d),t.removeEventListener("webglcontextlost",x),e.deleteBuffer(m),e.deleteProgram(i),e.getExtension("WEBGL_lose_context")?.loseContext(),t.remove()}}}function L(r){const f=window.matchMedia("(max-width: 760px), (pointer: coarse)").matches,t=new Map,e=new Set;let i=0;const m=n=>{i=e.size?requestAnimationFrame(m):0,e.forEach(u=>t.get(u)?.draw(n))},v=new IntersectionObserver(n=>{n.forEach(u=>{const c=u.target;if(u.isIntersecting){if(!t.has(c)){let l=null;try{l=S(c,{compact:f})}catch{l=null}t.set(c,l)}t.get(c)&&e.add(c)}else e.delete(c)}),e.size&&!i&&(i=requestAnimationFrame(m))},{rootMargin:"120px 0px"});return r.forEach(n=>v.observe(n)),()=>{v.disconnect(),cancelAnimationFrame(i),i=0,t.forEach(n=>n?.dispose()),t.clear(),e.clear()}}export{L as mountMist};
