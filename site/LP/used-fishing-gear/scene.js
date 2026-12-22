(() => {
  const $ = selector => document.querySelector(selector);
  const scene=$('.hero-scene'), waves=$('.surface-waves'), photo=$('.hero-photo img');
  const ns='http://www.w3.org/2000/svg';
  const circles=(parent,count)=>Array.from({length:count},()=>{const circle=document.createElementNS(ns,'circle');parent.append(circle);return circle;});
  const foam=circles($('.surface-foam'),46),splash=circles($('.cast-splash'),10);
  const closing=$('.closing'),closingWaves=$('.closing-waves'),closingFoam=circles($('.closing-foam'),32);
  let progress=0,waterline=Infinity;
  function curve(width,base,phase,amplitude){
    const y=x=>base+Math.sin(x/width*Math.PI*3.5+phase)*amplitude+Math.sin(x/width*Math.PI*6-phase*.7)*amplitude*.3;
    const slope=x=>Math.cos(x/width*Math.PI*3.5+phase)*amplitude*Math.PI*3.5/width+Math.cos(x/width*Math.PI*6-phase*.7)*amplitude*.3*Math.PI*6/width;
    let path=`M0 ${y(0)}`;const dx=width/20;
    for(let i=0;i<20;i++){const x=i*dx,next=x+dx;path+=`C${x+dx/3} ${y(x)+slope(x)*dx/3} ${next-dx/3} ${y(next)-slope(next)*dx/3} ${next} ${y(next)}`;}
    return {path,y};
  }
  function render(value=progress){
    progress=value;
    if(!document.body.classList.contains('surface-enhanced'))return;
    scene.dataset.surfaceProgress=progress.toFixed(4);
    const rect=scene.getBoundingClientRect(),width=rect.width,height=rect.height;
    const advance=Math.max(0,Math.min(1,(progress-.12)/.83));
    const base=height*(1.08-advance*1.2),phase=progress*7,amplitude=12+Math.sin(progress*Math.PI)*9;
    const boundary=curve(width,base,phase,amplitude);
    waves.setAttribute('viewBox',`0 0 ${width} ${height}`);
    $('.water-cut-path').setAttribute('d',`${boundary.path}L${width} ${height+80}H0Z`);
    $('.surface-reflection').setAttribute('d',curve(width,base-7,phase+.14,amplitude).path);
    $('.wave-back').setAttribute('d',curve(width,base+6,phase+.4,amplitude*.95).path);
    $('.wave-front').setAttribute('d',boundary.path);
    foam.forEach((circle,i)=>{
      const x=((i*31.7+progress*width*.08)%(width+40))-20;
      circle.setAttribute('cx',x);circle.setAttribute('cy',boundary.y(x)+4+(i%5)*3);
      circle.setAttribute('r',.8+(i%4)*.65);circle.style.opacity=String(.2+(i%5)*.13);
    });
    // Use the rendered cover crop, including parent scale and y parallax.
    const imageRect=photo.getBoundingClientRect();
    const scale=Math.max(imageRect.width/photo.naturalWidth,imageRect.height/photo.naturalHeight);
    const position=getComputedStyle(photo).objectPosition.split(' ').map(value=>parseFloat(value)/100);
    const drawWidth=photo.naturalWidth*scale,drawHeight=photo.naturalHeight*scale;
    const tip={x:imageRect.left-rect.left+(imageRect.width-drawWidth)*position[0]+drawWidth*.84,y:imageRect.top-rect.top+(imageRect.height-drawHeight)*position[1]+drawHeight*.29};
    const endX=Math.min(width-12,Math.max(tip.x+width*.09,width*.89)),endY=boundary.y(endX);
    const cast=$('.cast-line');cast.setAttribute('viewBox',`0 0 ${width} ${height}`);
    const visible=innerWidth>=768&&Number.isFinite(tip.x)&&endY>tip.y+12&&progress>.025;
    cast.style.opacity=visible?'1':'0';
    if(visible)$('.cast-line path').setAttribute('d',`M${tip.x} ${tip.y}Q${tip.x+(endX-tip.x)*.7} ${tip.y-25} ${endX} ${endY}`);
    $('.cast-splash').style.opacity=visible&&endY<height?'1':'0';
    if(visible)splash.forEach((circle,i)=>{const spread=10+(Math.sin(progress*28+i)*.5+.5)*22;circle.setAttribute('cx',endX+Math.cos(i*2.4)*spread);circle.setAttribute('cy',endY+5-Math.abs(Math.sin(i*2.4))*spread);circle.setAttribute('r',1+(i%3)*.6);});
    const lineRect=$('.fishing-line').getBoundingClientRect();
    const lineX=lineRect.left+lineRect.width/2-rect.left;
    waterline=rect.top+scrollY+boundary.y(lineX)+16;
    clipLine();
  }
  function clipLine(){
    const firstChapter=$('#ch-01').getBoundingClientRect().top+scrollY;
    const top=document.body.classList.contains('surface-enhanced')?waterline:firstChapter;
    // Never reveal an earlier stretch of line above the water when scrolling back.
    $('.fishing-line').style.clipPath=`inset(${Math.max(0,Math.min(document.documentElement.scrollHeight,top))}px -32px 0 -32px)`;
  }
  function renderClosing(progress){
    const {width,height,top}=closing.getBoundingClientRect();
    // Moving farther than the section's native upward travel brings the wave down.
    const base=-70+progress*(height+150),phase=progress*6;
    const amplitude=width<768?10:17,boundary=curve(width,base,phase,amplitude);
    closing.dataset.surfaceProgress=progress.toFixed(4);
    closingWaves.setAttribute('viewBox',`0 0 ${width} ${height}`);
    $('.morning-cut-path').setAttribute('d',`${boundary.path}L${width} -80H0Z`);
    $('.closing-light').setAttribute('d',curve(width,base+24,phase+.08,amplitude).path);
    $('.closing-reflection').setAttribute('d',curve(width,base-7,phase+.14,amplitude).path);
    $('.closing-wave-back').setAttribute('d',curve(width,base+6,phase+.4,amplitude*.95).path);
    $('.closing-wave-front').setAttribute('d',boundary.path);
    $('.closing-photo img').style.transform=`translateY(${Math.max(0,Math.min(height-innerHeight,-top))}px)`;
    closingFoam.forEach((circle,i)=>{
      const x=(i+.4)/closingFoam.length*width;
      circle.setAttribute('cx',x);circle.setAttribute('cy',boundary.y(x)+4+(i%4)*2);
      circle.setAttribute('r',.7+(i%3)*.55);
    });
  }
  window.DepthScene={render,clipLine,renderClosing};
})();
