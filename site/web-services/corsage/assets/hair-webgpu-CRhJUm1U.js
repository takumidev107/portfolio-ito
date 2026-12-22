import{s as I,a as W,b as $,P as w,c as D,d as N,F as H,T as h,e as V,C as Y}from"./hair-field-DdO-x-US.js";const x=a=>`vec3f(${a.join(", ")})`,_=`
struct U { size: vec2f, time: f32, dt: f32, comb: vec4f, info: vec4f, look: vec4f };
const P: u32 = ${w}u;
@group(0) @binding(0) var<uniform> u: U;
`,X=_+`
@group(0) @binding(1) var<storage, read_write> pts: array<vec4f>;
@group(0) @binding(2) var<storage, read> roots: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> prm: array<vec4f>;

${H}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let s = id.x;
  if (s >= arrayLength(&roots)) { return; }
  let r = roots[s];
  var q = prm[s];
  let root = r.xy * u.size;
  let near = 1.0 - smoothstep(u.info.x * 0.4, u.info.x, distance(root, u.comb.xy));
  let combed = near * min(length(u.comb.zw) / 8.0, 1.0) * 0.16 * u.info.y;
  q.z = clamp(q.z + u.info.w * u.dt - combed - u.info.z, 0.0, 1.0);
  prm[s] = q;
  let order = smoothstep(0.0, 1.0, 1.0 - q.z);
  let base = s * P;
  pts[base] = vec4f(root, root);
  var lead = root;
  for (var j = 1u; j < P; j++) {
    let v = pts[base + j];
    let pos = v.xy;
    let fa = flowAngle(pos, u.time);
    let ma = r.w + q.x * f32(j) * 0.55 + 0.25 * sin(u.time * 0.5 + q.w + f32(j));
    let tidy = vec2f(cos(fa), sin(fa));
    var dir = mix(vec2f(cos(ma), sin(ma)), tidy, order);
    let len = length(dir);
    dir = select(tidy, dir / len, len > 0.001);
    var next = pos + (pos - v.zw) * 0.9 + dir * 1400.0 * u.dt * u.dt;
    let pull = 1.0 - smoothstep(0.0, u.info.x, distance(pos, u.comb.xy));
    next += u.comb.zw * pull * 0.55 * u.info.y;
    let seg = next - lead;
    next = lead + seg / max(length(seg), 0.0001) * r.z;
    pts[base + j] = vec4f(next, pos);
    lead = next;
  }
}`,J=_+`
@group(0) @binding(1) var<storage, read> pts: array<vec4f>;
@group(0) @binding(3) var<storage, read> prm: array<vec4f>;
struct Out { @builtin(position) pos: vec4f, @location(0) color: vec4f };

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> Out {
  let segs = P - 1u;
  let s = vi / P;
  let j = vi % P;
  let k = min(j, segs - 1u);
  let base = s * P;
  let p = pts[base + j].xy;
  let t = normalize(pts[base + k + 1u].xy - pts[base + k].xy + vec2f(1e-4, 0.0));
  let q = prm[s];
  let aligned = pow(abs(dot(t, vec2f(0.81, -0.58))), 4.0);
  let band = exp(-pow((dot(p / u.size.y, vec2f(0.58, 0.81)) - u.look.x) / 0.26, 2.0));
  let sheen = aligned * (0.2 + 0.8 * band);
  var tone = mix(${x(h.dark)}, ${x(h.light)}, q.y);
  tone = mix(tone, ${x(h.rose)}, step(0.94, q.y));
  let color = mix(tone, ${x(h.sheen)}, clamp(sheen * 0.85 + 0.04, 0.0, 1.0));
  let alpha = (u.look.y + 0.44 * sheen) * (1.0 - 0.65 * f32(j) / f32(segs));
  var o: Out;
  o.pos = vec4f(p.x / u.size.x * 2.0 - 1.0, 1.0 - p.y / u.size.y * 2.0, 0.0, 1.0);
  o.color = vec4f(color * alpha, alpha);
  return o;
}

@fragment
fn fs(i: Out) -> @location(0) vec4f { return i.color; }`;async function Q(a,{onFail:R}){const g=await navigator.gpu?.requestAdapter().catch(()=>null);if(!g)return null;const t=await g.requestDevice().catch(()=>null);if(!t)return null;let l=!1,j=!1,P,m,b,B,c,f,S,v,y,G,U,k,E,z,q;const d=e=>{l||(l=!0,P?.stop(),m?.dispose(),t.destroy(),j&&R(e))};t.addEventListener("uncapturederror",e=>{e.preventDefault(),d(e.error?.message)}),t.lost.then(e=>{e.reason!=="destroyed"&&d(e.message)});try{if(b=a.getContext("webgpu"),!b)return d("no webgpu context"),null;B=navigator.gpu.getPreferredCanvasFormat(),b.configure({device:t,format:B,alphaMode:"opaque"}),c=I("webgpu",{fallbackAdapter:g.info?.isFallbackAdapter||g.isFallbackAdapter});const{roots:e,params:r}=W(c);z=a.clientWidth||innerWidth,q=a.clientHeight||innerHeight;const n=(o,s)=>{const u=t.createBuffer({size:o.byteLength,usage:s|GPUBufferUsage.COPY_DST});return t.queue.writeBuffer(u,0,o),u},p=n($(e,r,z,q),GPUBufferUsage.STORAGE),i=n(e,GPUBufferUsage.STORAGE),L=n(r,GPUBufferUsage.STORAGE);f=new Uint32Array(c*(w+1));for(let o=0,s=0;o<c;o++){for(let u=0;u<w;u++)f[s++]=o*w+u;f[s++]=4294967295}S=n(f,GPUBufferUsage.INDEX),v=new Float32Array(16),y=t.createBuffer({size:v.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),t.pushErrorScope("validation"),G=t.createComputePipeline({layout:"auto",compute:{module:t.createShaderModule({code:X}),entryPoint:"main"}});const M=t.createShaderModule({code:J}),T={srcFactor:"one",dstFactor:"one-minus-src-alpha"};U=t.createRenderPipeline({layout:"auto",vertex:{module:M,entryPoint:"vs"},fragment:{module:M,entryPoint:"fs",targets:[{format:B,blend:{color:T,alpha:T}}]},primitive:{topology:"line-strip",stripIndexFormat:"uint32"}}),k=t.createBindGroup({layout:G.getBindGroupLayout(0),entries:[y,p,i,L].map((o,s)=>({binding:s,resource:{buffer:o}}))}),E=t.createBindGroup({layout:U.getBindGroupLayout(0),entries:[[0,y],[1,p],[3,L]].map(([o,s])=>({binding:o,resource:{buffer:s}}))})}catch(e){return d(e?.message),null}const F=await t.popErrorScope().catch(e=>e);if(F||l)return d(F?.message),null;j=!0,m=D(a);let O=z,A=q,C=0;return P=N(a,{resize(e,r){O=e,A=r},step(e){C+=e;const{comb:r,info:n}=m.read(e,O,A);v.set([O,A,C,e,...r,...n,V(C),.3,0,0]),t.queue.writeBuffer(y,0,v);const p=t.createCommandEncoder(),i=p.beginComputePass();i.setPipeline(G),i.setBindGroup(0,k),i.dispatchWorkgroups(Math.ceil(c/64)),i.end(),t.queue.submit([p.finish()])},draw(){const e=t.createCommandEncoder(),r=e.beginRenderPass({colorAttachments:[{view:b.getCurrentTexture().createView(),clearValue:[...Y,1],loadOp:"clear",storeOp:"store"}]});r.setPipeline(U),r.setBindGroup(0,E),r.setIndexBuffer(S,"uint32"),r.drawIndexed(f.length),r.end(),t.queue.submit([e.finish()])}}),{stop:()=>{l||(l=!0,P.stop(),m.dispose(),t.destroy())}}}export{Q as startHairWebGPU};
