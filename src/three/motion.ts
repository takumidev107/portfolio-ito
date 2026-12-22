import { horseHindMotion } from './horse-rig';

/** Object-space deformation shared by the visible point shader and GPU tests.
 * Each point carries its anatomical region, pivot weights and original normal. */
export const objectMotion = `
vec2 turn2(vec2 p,float angle){float c=cos(angle),s=sin(angle);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
${horseHindMotion}
void animateObject(inout vec3 p,inout vec3 n,float time){
  if(uReduced>.5)return;
  if(uKind<.5){
    if(aMotion.x>.5){
      vec2 anchor=aMotion.yz;
      float flutter=sin(time*1.45+aMotion.x*2.1)*.44;
      p.xy=turn2(p.xy-anchor,flutter+time*.21)+anchor;
      p.x+=sin(time*.85+aMotion.x*2.1)*.23;
      p.y+=cos(time*.69+aMotion.x*1.7)*.24;
      p.z+=sin(time*.95+aMotion.x)*.16;
      n.xy=turn2(n.xy,flutter+time*.21);
    }else{
      float r=length(p.xy);
      float petal=aWing;
      float bend=sin(time*1.05+petal*.72)*.14*smoothstep(.18,1.8,r);
      p.z+=bend*r*.32;
      p.xy*=1.+sin(time*.85)*.018*smoothstep(.2,1.7,r);
      n.xy-=p.xy*bend*.20;
      if(aMaterial<.5)p.xy+=vec2(sin(time*2.+p.y*8.),cos(time*1.7+p.x*9.))*.009;
    }
    p.xy=turn2(p.xy,sin(time*.55)*.035);
    n.xy=turn2(n.xy,sin(time*.55)*.035);
  }else if(uKind<1.5){
    if(abs(aWing)>.1){
      float hind=1.-smoothstep(-.15,.15,p.y);
      float flap=.18+sin(time*3.8-hind*.18)*.67;
      float side=sign(aWing);
      vec2 hinge=vec2(side*.075,.12);
      p.xz=turn2(p.xz-hinge,side*flap)+hinge;
      n.xz=turn2(n.xz,side*flap);
    }else if(p.y>.8){p.x+=sin(time*3.+p.y*5.)*.025*(p.y-.8);}
    float bank=sin(time*.83)*.065;
    p.xy=turn2(p.xy,bank);n.xy=turn2(n.xy,bank);
    p.y+=sin(time*1.7)*.11;
  }else if(uKind<2.5){
    if(aMaterial>2.5&&aMaterial<3.5){
      vec2 relative=p.xy-vec2(0.,.65);
      float unfurl=sin(time*.82-aWing*.24)*smoothstep(.15,.95,aUv.y);
      float open=1.+unfurl*(.022+aWing*.003);
      p.xy=vec2(0.,.65)+relative*open;
      p.z+=unfurl*(.032+aWing*.006);
      n.xy*=1./open;
    }else{
      float leaf=sin(time*1.8+p.y*3.5)*.038;
      p.z+=leaf*smoothstep(.1,.8,abs(p.x));
    }
    p.x+=sin(time*.75)*.065*smoothstep(-2.3,1.8,p.y);
  }else if(uKind<3.5){
    float gait=time*3.2;
    if(aMotion.x>.5&&aMotion.x<4.5){
      float front=1.-step(2.5,aMotion.x);
      float far=mod(aMotion.x,2.)<.5?1.:0.;
      float phase=gait+far*3.141593+(1.-front)*1.7;
      if(front<.5){animateHindLeg(p,n,phase);}
      else{
        vec2 hip=vec2(.53,.10);
        vec2 knee=far>.5?vec2(.78,-.67):vec2(.63,-.70);
        float flex=max(0.,sin(phase+.45))*.62;
        vec2 bent=turn2(p.xy-knee,flex)+knee;
        p.xy=mix(p.xy,bent,aMotion.z);
        n.xy=turn2(n.xy,flex*aMotion.z);
        float stride=sin(phase)*.43;
        p.xy=mix(p.xy,turn2(p.xy-hip,stride)+hip,aMotion.y);
        n.xy=turn2(n.xy,stride*aMotion.y);
      }
    }else if(aMotion.x>4.5){
      p.z+=sin(gait*1.4+p.x*3.)*.18*aMotion.y;
      p.y+=cos(gait*1.1+p.x*2.)*.065*aMotion.y;
    }
    float head=smoothstep(.62,1.32,p.y)*smoothstep(.30,.95,p.x);
    float nod=sin(gait+.4)*.055*head;
    p.xy=turn2(p.xy-vec2(.62,.65),nod)+vec2(.62,.65);
    n.xy=turn2(n.xy,nod);
    p.y+=sin(gait*2.)*.045;
  }else if(uKind<4.5){
    if(p.y> -1.48){
      vec2 hinge=p.xy-vec2(0.,-1.45);
      float radius=length(hinge),angle=atan(hinge.x,hinge.y);
      float opening=.39+.61*(.5+.5*sin(time*1.05));
      float change=angle*(opening-1.);
      p.xy=vec2(sin(angle*opening),cos(angle*opening))*radius+vec2(0.,-1.45);
      n.xy=turn2(n.xy,-change);
      p.z+=sin(angle*15.+time*1.2)*.025*(1.-opening)*radius;
    }else{
      float hanging=1.-smoothstep(-2.35,-1.46,p.y);
      p.x+=sin(time*2.1+(p.y+1.45)*2.)*.17*hanging;
      p.z+=cos(time*1.5)*.055*hanging;
    }
    float rock=sin(time*.72)*.055;
    p.xy=turn2(p.xy-vec2(0.,-1.45),rock)+vec2(0.,-1.45);n.xy=turn2(n.xy,rock);
  }else if(uKind<5.5){
    float phase=fract(time*.72);
    float first=exp(-pow((phase-.12)/.055,2.));
    float second=.48*exp(-pow((phase-.32)/.075,2.));
    float beat=first+second;
    p.xy*=1.+beat*.085;p.z*=1.+beat*.12;
    p.z+=sin(length(p.xy)*10.-time*5.)*.009;
  }else{
    if(aMaterial>6.5&&aMaterial<7.5){
      p.y+=sin(time*.42)*.20;p.x+=cos(time*.25)*.035;
    }else if(aMotion.x>.5&&aSeed<.30){
      float fall=fract(time*.16+aSeed*7.);
      float angle=atan(p.z/.65,p.x)+sin(time*.5+aSeed*19.)*.10;
      float radius=.18+fall*2.10;
      p=vec3(cos(angle)*radius,1.60-pow(fall,.77)*2.55,sin(angle)*radius*.65);
      p.x+=sin(time*2.+aSeed*17.)*.075;
      p.z+=.10+cos(time*1.2+aSeed*13.)*.045;
    }else if(aMaterial>7.5&&aMaterial<8.5){
      p.x+=sin(time*.8+aSeed*9.)*.25;p.y+=sin(time*1.1+aSeed*5.)*.035;
    }
  }
  n=normalize(n);
}`;
