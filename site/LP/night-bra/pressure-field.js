// A small pressure texture in screen coordinates. No image pixels are stored here.
export class PressureField {
 constructor(width,height){this.width=width;this.height=height;this.values=new Float32Array(width*height);this.wrinkles=new Float32Array(width*height);this.pixels=new Uint8Array(width*height*4);this.blur=new Float32Array(width*height);this.scratch=new Float32Array(width*height);this.warp=new Float32Array(width*height*2);}
 decay(dt){const factor=Math.exp(-dt);for(let i=0;i<this.values.length;i++){this.values[i]*=factor;this.wrinkles[i]*=factor;}}
 stroke(from,to,dt,viewportWidth,viewportHeight,held){
  const radius=(viewportWidth<=900?95:130)*(held?1.5:1),depth=(held?1:.42),distance=Math.hypot((to.x-from.x)*viewportWidth,(to.y-from.y)*viewportHeight),steps=Math.max(1,Math.ceil(distance/(radius*.2)));
  for(let n=0;n<=steps;n++){
   const x=from.x+(to.x-from.x)*n/steps,y=from.y+(to.y-from.y)*n/steps,rx=radius/viewportWidth,ry=radius/viewportHeight;
   const left=Math.max(0,Math.floor((x-rx*2)*this.width)),right=Math.min(this.width-1,Math.ceil((x+rx*2)*this.width)),bottom=Math.max(0,Math.floor((y-ry*2)*this.height)),top=Math.min(this.height-1,Math.ceil((y+ry*2)*this.height));
   for(let row=bottom;row<=top;row++)for(let col=left;col<=right;col++){const dx=(col/(this.width-1)-x)/rx,dy=(row/(this.height-1)-y)/ry,value=depth*Math.exp(-2*(dx*dx+dy*dy)),index=row*this.width+col;this.values[index]=Math.max(this.values[index],value);
    const radius=Math.hypot(dx,dy),angle=Math.atan2(dy,dx),fold=depth*Math.exp(-Math.pow((radius-.78)/.32,2))*Math.cos(angle*10+.65*Math.sin(angle*3));
    const previous=this.wrinkles[index],a=previous*previous,b=fold*fold;this.wrinkles[index]=(previous*a+fold*b)/(a+b||1);}
  }
 }
 sample(x,y){return this.values[Math.round(y*(this.height-1))*this.width+Math.round(x*(this.width-1))];}
 // Smooth before taking normals; never differentiate a quantized pressure texture.
 encode(viewportWidth=this.width,viewportHeight=this.height){
  const w=this.width,h=this.height,kernel=[1,4,6,4,1],dx=viewportWidth/w,dy=viewportHeight/h;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let sum=0;for(let k=-2;k<=2;k++)sum+=this.values[y*w+Math.max(0,Math.min(w-1,x+k))]*kernel[k+2];this.scratch[y*w+x]=sum/16;}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){let sum=0;for(let k=-2;k<=2;k++)sum+=this.scratch[Math.max(0,Math.min(h-1,y+k))*w+x]*kernel[k+2];this.blur[y*w+x]=sum/16;}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const gx=(this.blur[y*w+Math.min(w-1,x+1)]-this.blur[y*w+Math.max(0,x-1)])*460/(2*dx),gy=(this.blur[Math.min(h-1,y+1)*w+x]-this.blur[Math.max(0,y-1)*w+x])*460/(2*dy),scale=28/Math.max(1,Math.hypot(gx,gy)),i=(y*w+x)*2;
   this.warp[i]=gx*scale;this.warp[i+1]=gy*scale;
  }
  let maxX=0,maxY=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*2;
   if(x+1<w)maxX=Math.max(maxX,Math.hypot(this.warp[i+2]-this.warp[i],this.warp[i+3]-this.warp[i+1])/dx);
   if(y+1<h)maxY=Math.max(maxY,Math.hypot(this.warp[i+w*2]-this.warp[i],this.warp[i+w*2+1]-this.warp[i+1])/dy);
  }
  // A global bound stays continuous and leaves headroom for 8-bit quantization.
  const limit=Math.min(1,.65/(Math.hypot(maxX,maxY)||1));this.displacementScale=28*limit;
  for(let i=0;i<this.values.length;i++){const value=Math.round(Math.min(1,this.values[i])*255),j=i*4;this.pixels[j]=value;this.pixels[j+1]=Math.round(127.5+127.5*this.wrinkles[i]);this.pixels[j+2]=Math.round(128+this.warp[i*2]/28*127);this.pixels[j+3]=Math.round(128+this.warp[i*2+1]/28*127);}return this.pixels;}
}
