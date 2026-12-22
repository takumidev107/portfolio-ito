import { objectMotion } from './motion';

// Ashima Arts / Ian McEwan 3D simplex noise, MIT licensed.
const simplex = `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
 const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.,.5,1.,2.);
 vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
 vec3 g=step(x0.yzx,x0.xyz),l=1.-g;vec3 i1=min(g.xyz,l.zxy),i2=max(g.xyz,l.zxy);
 vec3 x1=x0-i1+C.xxx,x2=x0-i2+C.yyy,x3=x0-D.yyy;
 i=mod289(i);vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
 float n_=1./7.;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);
 vec4 x_=floor(j*ns.z),y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy,y=y_*ns.x+ns.yyyy;
 vec4 h=1.-abs(x)-abs(y),b0=vec4(x.xy,y.xy),b1=vec4(x.zw,y.zw);
 vec4 s0=floor(b0)*2.+1.,s1=floor(b1)*2.+1.,sh=-step(h,vec4(0.));
 vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy,a1=b1.xzyw+s1.xzyw*sh.zzww;
 vec3 p0=vec3(a0.xy,h.x),p1=vec3(a0.zw,h.y),p2=vec3(a1.xy,h.z),p3=vec3(a1.zw,h.w);
 vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
 p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
 vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m*=m;
 return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`;

export const particleVertex = `
${simplex}
attribute vec3 aMist;
attribute vec4 aMotion;
attribute vec2 aUv;
attribute float aMaterial;
attribute float aSeed;
attribute float aPhase;
attribute float aSize;
attribute float aWing;
uniform float uTime;
uniform float uAssemble;
uniform float uDissolve;
uniform float uDust;
uniform float uPixelRatio;
uniform float uReduced;
uniform float uKind;
uniform float uModelScale;
uniform float uModelOffset;
uniform float uModelTilt;
uniform vec3 uPointer;
varying vec3 vColor;
varying float vAlpha;
varying float vDust;
varying vec3 vParticlePosition;
${objectMotion}

// A single, continuous world-space wind field is shared by every shape.
// No shape-dependent scale, seed or reset enters this function.
vec4 stormField(float time){
  float speed=mix(1.,.20,uReduced);
  float t=time*speed;
  float angle=atan(aMist.z,aMist.x)+t*(.30+aSeed*.10);
  float radius=1.10+length(aMist.xz)*.46;
  float lane=floor(aSeed*4.);
  float y=.42+aMist.y*.20+sin(angle*1.4+lane*1.5708+t*.32)*.62+sin(t*.25+lane)*.26;
  float eddy=snoise(vec3(aMist.yz*.47,t*.21+aSeed*2.));
  float curl=snoise(vec3(aMist.zx*.39,t*.17-aSeed));
  float fade=.72+.28*smoothstep(-.8,.8,curl);
  return vec4(cos(angle)*radius+sin(y*.83+t*.47)*.58+eddy*.46,
    y+sin(angle*1.7+t*.4)*.35,
    sin(angle)*radius*.66+curl*.68,fade);
}
void main(){
  float gathered=smoothstep(aPhase*.30,aPhase*.30+.70,uAssemble);
  float released=smoothstep((1.-aPhase)*.27,(1.-aPhase)*.27+.73,uDissolve);
  float shape=gathered*(1.-released);
  #ifdef DEPTH_PASS
    if(shape<.985){gl_Position=vec4(3.,3.,3.,1.);gl_PointSize=1.;vAlpha=0.;vDust=1.;return;}
  #endif
  vec3 target=position,n=normal;
  animateObject(target,n,uTime);
  float snowFade=1.;
  if(uKind>5.5&&aMotion.x>.5&&aSeed<.30&&uReduced<.5){
    float fall=fract(uTime*.16+aSeed*7.);
    snowFade=smoothstep(0.,.07,fall)*(1.-smoothstep(.88,1.,fall));
  }
  if(uKind>5.5&&aMaterial>6.5&&aMaterial<7.5){
    float mountain=1.52-pow(clamp(abs(target.x)/2.39,0.,1.),.77)*2.65;
    snowFade*=smoothstep(mountain-.02,mountain+.04,target.y);
  }
  target.xy=turn2(target.xy,uModelTilt);n.xy=turn2(n.xy,uModelTilt);
  target=target*uModelScale+vec3(0.,uModelOffset,0.);
  if(uReduced<.5){
    float gust=.5+.5*sin(uTime*.21)*sin(uTime*.57+1.3);
    gust*=gust;
    float height=smoothstep(-2.6,2.2,target.y);
    float sway=(.45+.55*snoise(vec3(target.y*.32,uTime*.28,1.7)))*gust;
    target.x+=sway*.16*height;
    target.z+=sin(uTime*1.25+target.y*1.6+aSeed*.6)*.035*(.3+gust)*height;
    target.y+=sin(uTime*.9+target.x*1.3)*.018;
  }
  vec4 field=vec4(0.,0.,0.,1.);
  if(shape<.9999)field=stormField(uTime);
  vec3 p=mix(field.xyz,target,shape);
  float arc=shape*(1.-shape);
  float vortex=(1.-shape)*(1.-uReduced*.85);
  p+=vec3(sin(aSeed*32.+uTime*.8),cos(aSeed*19.+uTime),sin(aSeed*23.-uTime*.7))*arc*.70;
  vec3 delta=p-uPointer;
  float near=exp(-dot(delta,delta)*2.6);
  p+=(normalize(delta+vec3(.0001))*.22+vec3(-delta.y,delta.x,0.)*.35)*near*shape*(1.-uReduced);
  vParticlePosition=p;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  float tiny=mix(1.,1.14,uDust)*aSize*uPixelRatio*11.8/max(2.,-mv.z);
  bool flower=uKind<.5||(uKind>1.5&&uKind<2.5);
  bool petal=flower&&((uKind<.5&&(aMaterial>.5&&aMaterial<1.5||aMaterial>10.))||(uKind>1.5&&aMaterial>2.5&&aMaterial<3.5));
  if(flower)tiny*=mix(1.,1.12,shape);
  gl_PointSize=clamp(tiny,.85*uPixelRatio,2.2*uPixelRatio);
  #ifdef DEPTH_PASS
    // Opaque petal tissue occludes deeper layers; the visible pass stays points.
    if(petal&&uKind>1.5)gl_PointSize*=1.55;
  #endif
  vec3 viewNormal=normalize(normalMatrix*n);
  float facing=.34+.66*abs(dot(viewNormal,normalize(-mv.xyz)));
  float shell=.25+.75*smoothstep(-.55,.7,target.z);
  if(uKind<.5||uKind>3.5&&uKind<4.5)shell=.85;
  if(petal)shell=1.;
  if(uKind>5.5&&aMaterial>6.5&&aMaterial<7.5)shell=1.;
  vec3 dustColor=mix(vec3(.16,.36,.59),vec3(.63,.80,1.),aSeed*.58+.18);
  vec3 modelColor=color*(.70+.30*max(dot(viewNormal,normalize(vec3(-.4,.65,1.))),0.));
  if(flower)modelColor=color*(.91+.09*abs(viewNormal.z));
  vColor=mix(dustColor,modelColor,shape);
  float twinkle=.88+.12*sin(uTime*(1.-uReduced)*1.05+aSeed*41.);
  float cloudEdge=field.w;
  vAlpha=mix(.29*(.8+uDust*.35)*cloudEdge,.90*facing*shell*snowFade,shape)*twinkle;
  if(petal)vAlpha*=mix(1.,1.18,shape);
  if(petal&&uKind>1.5)vAlpha=mix(.29*(.8+uDust*.35)*cloudEdge,1.03*(.70+.30*facing)*snowFade,shape)*twinkle;
  if(uKind<.5&&aMaterial<.5)vAlpha*=mix(1.,.70,shape);
  vDust=vortex;
}`;

export const particleFragment = `
varying vec3 vColor;
varying float vAlpha;
varying float vDust;
void main(){
  float r=length(gl_PointCoord-.5)*2.;
  if(r>1.)discard;
  float core=exp(-r*r*5.5)*(1.-smoothstep(.72,1.,r));
  gl_FragColor=vec4(vColor*mix(1.8,1.28,vDust),core*vAlpha);
}`;

// Only point cores write depth. There is no triangle surface or solid fill.
// Outgoing dust skips this pass so its multiple transparent layers can swirl.
export const particleDepthFragment = `
varying float vAlpha;
varying float vDust;
void main(){
  if(vDust>.015||vAlpha<.04||length(gl_PointCoord-.5)*2.>.70)discard;
  gl_FragColor=vec4(0.);
  gl_FragDepth=min(1.,gl_FragCoord.z+.0000004);
}`;

export const atmosphereVertex = `
attribute float aSize;
attribute float aSeed;
uniform float uTime;
uniform float uPixelRatio;
uniform float uSpeed;
varying float vAlpha;
void main(){
  vec3 p=position;
  p.x+=sin(uTime*uSpeed+aSeed*10.)*.35;
  p.y+=cos(uTime*uSpeed*.7+aSeed*9.)*.25;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=aSize*uPixelRatio*(8./-mv.z);
  vAlpha=.55+.35*sin(aSeed*20.+uTime*.3);
}`;
export const atmosphereFragment = `
uniform vec3 uColor;
uniform float uOpacity;
varying float vAlpha;
void main(){
  float r=length(gl_PointCoord-.5)*2.;
  if(r>1.)discard;
  gl_FragColor=vec4(uColor,exp(-r*r*5.)*(1.-smoothstep(.6,1.,r))*uOpacity*vAlpha);
}`;
