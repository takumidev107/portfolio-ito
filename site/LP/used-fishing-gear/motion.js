(() => {
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
  const sections = $$('[data-depth]');
  const reducedQuery = matchMedia('(prefers-reduced-motion: reduce)');
  const colors = ['#0B5AA6','#0A3E78','#082B57','#061C3A','#04111F','#02080F'];
  const rgb = hex => [1,3,5].map(offset => parseInt(hex.slice(offset,offset+2),16));
  const readout = $('[data-testid="depth-readout"]');
  const line = $('.page-line'); const lineContainer = $('.fishing-line'); const lure = $('.sinking-lure');
  const railLinks = $$('.rail-scale a');
  let markers = [], depth = 0, activeSection = -1, length = 1, startY = 0, bottomY = 1;
  let lastScroll = scrollY, lastScrollTime = performance.now(), velocity = 0, scheduled = false;
  let sonarProgress = .1, textBounds = [];
  const textRegions = $$('main p, main h1, main h2, main h3, main li, main figcaption, main .eyebrow');
  function measure() {
    markers = sections.map(section => ({element:section,y:section.id === 'surface' ? 0 : section.getBoundingClientRect().top + scrollY - $('.site-header').offsetHeight,depth:Number(section.dataset.depth)}));
    startY = $('.hero').offsetHeight * .77;
    bottomY = $('#ch-11').getBoundingClientRect().top + scrollY + Math.min(innerHeight * .65, 650);
    const height = document.documentElement.scrollHeight;
    lineContainer.style.height = `${height}px`;
    const width = lineContainer.clientWidth;
    $('.line-svg').setAttribute('viewBox',`0 0 ${width} ${height}`);
    line.setAttribute('d',`M${width/2} ${startY} C${width/2+8} ${startY+160},${width/2-7} ${startY+320},${width/2} ${startY+480} L${width/2} ${bottomY}`);
    length = line.getTotalLength(); line.style.strokeDasharray = `${length}`;
    // Map each 10m color interval to its real chapter position, including pin spacing.
    const stops = $$('#pe-gradient stop');
    for(let i=0;i<10;i++){
      const position = d => d===0 ? 0 : d===100 ? 1 : clamp((markers.find(marker=>marker.depth===d).y+innerHeight*.65-startY)/(bottomY-startY));
      stops[i*2].setAttribute('offset',`${position(i*10)*100}%`);
      stops[i*2+1].setAttribute('offset',`${position((i+1)*10)*100}%`);
    }
    update(); resizeCanvas();
  }
  function update() {
    scheduled = false;
    if (!markers.length) return;
    const y = scrollY;
    const state = DepthModel.sample(markers,y,document.documentElement.scrollHeight-innerHeight);
    const {index} = state; depth = state.depth; const a=markers[index];
    document.documentElement.dataset.depth=depth.toFixed(3);
    readout.innerHTML = `${depth.toFixed(1)} <small>m</small>`;
    $('.depth-chapter').textContent = a.element.dataset.chapter;
    const c = Math.min(4,Math.floor(depth/20)), mix = clamp((depth-c*20)/20);
    const color = rgb(colors[c]).map((v,i) => Math.round(v + (rgb(colors[c+1])[i]-v)*mix));
    document.documentElement.style.setProperty('--water',`rgb(${color.join(' ')})`);
    $('.rail-cursor').style.top = `${depth}%`;
    $('.mobile-progress i').style.transform = `scaleX(${depth/100})`;
    $('.site-header').classList.toggle('is-submerged', y > $('.hero').offsetHeight*.7);
    if (activeSection !== index) {
      railLinks.forEach((link,i) => { if(i === index-1) link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current'); });
      if(activeSection>=0&&!reducedQuery.matches)lure.animate([{translate:'0 0'},{translate:'0 -10px'},{translate:'0 0'}],{duration:300,easing:'ease-out'});
      activeSection = index;
    }
    $$('.depth-plane').forEach(plane=>plane.classList.toggle('is-current',Number(plane.dataset.depthPlane)===Math.floor(depth/10)*10));
    if (!reducedQuery.matches) {
      $('.light-shafts').style.opacity = `${clamp(1-depth/32)}`;
      $('.deep-texture').style.transform = `translateY(${-depth*.16}px)`;
      const next=markers[Math.min(index+1,markers.length-1)];
      const depthPosition=a.y+(next.y-a.y)*state.fraction;
      const target = depth>=100?bottomY:clamp(depthPosition + innerHeight*.65,startY,bottomY);
      const progress = clamp((target-startY)/(bottomY-startY));
      line.style.strokeDashoffset = `${length*(1-progress)}`;
      const point = line.getPointAtLength(length*progress);
      lure.style.top = `${point.y-7}px`;
      lure.style.transform = `rotate(${75+clamp(velocity,-1,1)*13}deg)`;
      lure.style.opacity = y < startY-innerHeight*.5 ? '0' : '1';
    }
    window.DepthScene?.clipLine();
    textBounds=textRegions.map(element=>element.getBoundingClientRect()).filter(rect=>rect.bottom>0&&rect.top<innerHeight);
    if (reducedQuery.matches) sonarProgress=.4;
    else if (!document.body.classList.contains('sonar-enhanced')) sonarProgress = clamp((y-$('#ch-05').offsetTop+innerHeight)/Math.max(1,$('#ch-05').offsetHeight));
    drawSonar();
  }
  addEventListener('scroll', () => {
    const now = performance.now(); velocity = (scrollY-lastScroll)/Math.max(1,now-lastScrollTime);
    lastScroll = scrollY; lastScrollTime = now;
    if (!scheduled) { scheduled = true; requestAnimationFrame(update); }
  }, {passive:true});
  addEventListener('depthlayout',measure);

  // Sonar uses deterministic signals; its horizontal phase follows scroll only.
  const sonar = $('#sonar'), sonarContext = sonar.getContext('2d');
  const particles = $('#particles'), particleContext = particles.getContext('2d');
  let sonarWidth=1,sonarHeight=1,particleWidth=1,particleHeight=1;
  let sonarVisible=false,particlesVisible=true,frame=0,lastFrame=0;
  const motes = Array.from({length:140},(_,i)=>({x:((i*73.37)%100)/100,y:((i*31.19)%100)/100,r:.65+(i%4)*.45,speed:.004+(i%7)*.0015}));
  function resizeCanvas() {
    const dpr = Math.min(devicePixelRatio||1,1.75);
    sonarWidth=sonar.clientWidth;sonarHeight=sonar.clientHeight;
    sonar.width=Math.round(sonarWidth*dpr);sonar.height=Math.round(sonarHeight*dpr);sonarContext.setTransform(dpr,0,0,dpr,0,0);
    particleWidth=innerWidth;particleHeight=innerHeight;
    particles.width=Math.round(particleWidth*dpr);particles.height=Math.round(particleHeight*dpr);particleContext.setTransform(dpr,0,0,dpr,0,0);
    drawSonar();
  }
  function drawSonar() {
    if (!sonarVisible || !sonarWidth) return;
    const ctx=sonarContext,w=sonarWidth,h=sonarHeight;ctx.fillStyle='#02060C';ctx.fillRect(0,0,w,h);
    ctx.strokeStyle='#183145';ctx.lineWidth=.5;
    for(let i=1;i<8;i++){ctx.beginPath();ctx.moveTo(0,h*i/8);ctx.lineTo(w,h*i/8);ctx.stroke();}
    const palette=['#2E7BFF','#3ECF6E','#FFE14D','#FF9A1F','#E8323C'];
    const phase=sonarProgress*960;
    for(let x=0;x<w-20;x+=3){
      const p=x+phase;
      const floor=h*(.79+.035*Math.sin(p*.021)+.014*Math.sin(p*.091));
      for(let band=0;band<5;band++){ctx.fillStyle=palette[band];ctx.globalAlpha=.75;ctx.fillRect(x,floor+band*3,2,5+(Math.sin(p*.12)+1)*4);}
      for(let echo=0;echo<4;echo++){
        const center=(echo*139+70-phase)%(w+100);
        const distance=Math.abs(x-(center<0?center+w+100:center));
        if(distance<38){const yy=h*(.27+echo*.115)-Math.sqrt(Math.max(0,1-(distance/38)**2))*19;for(let band=0;band<4;band++){ctx.globalAlpha=.8;ctx.fillStyle=palette[band+1];ctx.fillRect(x,yy+band*2,3,2);}}
      }
      if(Math.sin(p*2.47)>.78){ctx.globalAlpha=.4;ctx.fillStyle='#2E7BFF';ctx.fillRect(x,(Math.sin(p*7.71)*.5+.5)*h*.7,2,2);}
    }
    ctx.globalAlpha=1;
  }
  new IntersectionObserver(entries=>{sonarVisible=entries[0].isIntersecting;if(sonarVisible)drawSonar();}).observe(sonar);
  function animateParticles(time) {
    frame=0;
    if(document.hidden||!particlesVisible||reducedQuery.matches)return;
    frame=requestAnimationFrame(animateParticles);
    if(time-lastFrame<33)return;
    const elapsed=Math.min(80,time-lastFrame||33);lastFrame=time;
    particleContext.clearRect(0,0,particleWidth,particleHeight);
    const count=Math.round(30+depth*1.05);
    for(let i=0;i<count;i++){
      const mote=motes[i];mote.y-=mote.speed*elapsed/3000;if(mote.y<0)mote.y=1;
      particleContext.fillStyle=`rgba(210,232,249,${.15+(i%4)*.065})`;
      particleContext.beginPath();particleContext.arc(mote.x*particleWidth,mote.y*particleHeight,mote.r,0,Math.PI*2);particleContext.fill();
    }
    // Keep the brighter particles outside reading areas.
    textBounds.forEach(rect=>particleContext.clearRect(rect.left-5,rect.top-3,rect.width+10,rect.height+6));
  }
  function startParticles(){if(!frame&&!document.hidden&&particlesVisible&&!reducedQuery.matches){lastFrame=performance.now();frame=requestAnimationFrame(animateParticles);}}
  new IntersectionObserver(entries=>{particlesVisible=entries[0].isIntersecting;startParticles();}).observe($('.water-world'));
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else startParticles();});
  reducedQuery.addEventListener('change',()=>{if(reducedQuery.matches){cancelAnimationFrame(frame);frame=0;lure.getAnimations().forEach(animation=>animation.cancel());}else startParticles();measure();});

  if (window.gsap && window.ScrollTrigger) {
    const {gsap,ScrollTrigger}=window;gsap.registerPlugin(ScrollTrigger);
    const mm=gsap.matchMedia();
    mm.add({desktop:'(min-width: 1024px)',mobile:'(max-width: 1023px)',coarse:'(pointer: coarse)',short:'(max-height: 700px)',reduce:'(prefers-reduced-motion: reduce)'}, context=>{
      const {desktop,coarse,short,reduce}=context.conditions;
      if(reduce)return;
      document.body.classList.add('motion-ready','surface-enhanced','closing-enhanced');
      let sonarTrigger;const cleanup=[];
      const pinHero=desktop&&!coarse&&!short;
      const heroTimeline=gsap.timeline({onUpdate(){window.DepthScene?.render(this.progress());},scrollTrigger:{trigger:'.hero',start:'top top',end:pinHero?'+=135%':'bottom top',pin:pinHero,scrub:.35,invalidateOnRefresh:true,onRefresh(self){
        // Refresh temporarily rewinds animations with callbacks suppressed on restore.
        // Repaint the SVG from the restored scroll progress, including after the pin.
        self.animation?.progress(self.progress);
        window.DepthScene?.render(self.progress);
      }}});
      heroTimeline.to('.hero-photo',{scale:1.075,yPercent:3,ease:'none',duration:1},0)
        .to('.hero-copy',{yPercent:-25,opacity:0,ease:'none',duration:.43},0)
        .to('.hero-bottom',{opacity:0,duration:.2},0)
        .to('.hero-shade',{opacity:.55,duration:.2},.43);
      heroTimeline.progress(heroTimeline.scrollTrigger.progress);
      window.DepthScene?.render(heroTimeline.progress());
      $$('.depth-plane').forEach(plane=>gsap.fromTo(plane,{y:36},{y:-36,ease:'none',scrollTrigger:{trigger:plane.parentElement,start:'top bottom',end:'bottom top',scrub:.8}}));
      $$('.fish-school').forEach((school,index)=>{
        gsap.fromTo(school,{xPercent:index===1?12:-12},{xPercent:index===1?-12:12,ease:'none',scrollTrigger:{trigger:school,start:'top bottom',end:'bottom top',scrub:1.1}});
        school.querySelectorAll('.fish-member').forEach((fish,i)=>gsap.to(fish,{x:`+=${(i%3-1)*20}`,y:`+=${(i%4-1.5)*9}`,ease:'none',scrollTrigger:{trigger:school,start:'top bottom',end:'bottom top',scrub:1}}));
      });
      gsap.to('.shop-float',{y:desktop?-85:-30,rotation:1,ease:'none',scrollTrigger:{trigger:'.declaration',start:'top bottom',end:'bottom top',scrub:1}});
      gsap.to('.light-shafts',{rotation:7,xPercent:5,ease:'none',scrollTrigger:{trigger:'.declaration',start:'top bottom',end:'bottom top',scrub:1.3}});
      $$('.media-parallax:not(.closing-photo) img').forEach(img=>gsap.fromTo(img,{yPercent:-5},{yPercent:5,ease:'none',scrollTrigger:{trigger:img.parentElement,start:'top bottom',end:'bottom top',scrub:1.2}}));
      gsap.from('.tackle-cell',{y:16,opacity:0,stagger:.13,duration:.5,scrollTrigger:{trigger:'.tackle-stage',start:'top 75%',end:'bottom 85%',scrub:.4}});
      gsap.fromTo('.tackle-photo',{filter:'brightness(.65)'},{filter:'brightness(1)',ease:'none',scrollTrigger:{trigger:'.tackle-stage',start:'top 85%',end:'center 55%',scrub:.5}});
      const branch=$('.branch-lines path'),branchLength=branch.getTotalLength();
      gsap.fromTo(branch,{strokeDasharray:branchLength,strokeDashoffset:branchLength},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.routes',start:'top 70%',end:'top 15%',scrub:.7}});
      gsap.from('.viewfinder li i',{opacity:.2,scale:.6,stagger:.2,scrollTrigger:{trigger:'.viewfinder',start:'top 60%',end:'bottom 70%',scrub:.4}});
      gsap.to('.estimate-band',{scaleX:.4,ease:'none',scrollTrigger:{trigger:'.convergence',start:'top 80%',end:'bottom 45%',scrub:.5}});
      gsap.from('.estimate-tick',{scaleY:.3,opacity:.3,ease:'none',scrollTrigger:{trigger:'.convergence',start:'top 70%',end:'bottom 45%',scrub:.5}});
      const panels=$$('[data-scan-panel]');
      function scan(index,progress){
        panels.forEach((panel,i)=>panel.classList.toggle('is-active',i===index));
        $('[data-scan-name]').textContent=['ROD','REEL','LURE'][index];
        $$('[data-scan-to]').forEach((button,i)=>{button.classList.toggle('is-active',i===index);button.setAttribute('aria-pressed',String(i===index));});
        const panel=panels[index];gsap.set(panel.querySelector('.scan-line'),{left:`${progress*100}%`});
        panel.querySelectorAll('.scan-spot').forEach((spot,i)=>gsap.set(spot,{opacity:progress>(.15+i*.22)?1:0}));
      }
      if(desktop){
        document.body.classList.add('sonar-enhanced','items-enhanced');scan(0,0);
        sonarTrigger=ScrollTrigger.create({trigger:'.sonar-pin',start:'top 105px',end:'+=200%',pin:true,scrub:true,invalidateOnRefresh:true,onUpdate:self=>{
          sonarProgress=self.progress;const step=Math.min(2,Math.floor(self.progress*3));scan(step,clamp(self.progress*3-step));drawSonar();
        }});
        $$('[data-scan-to]').forEach((button,index)=>{
          const onClick=()=>scrollTo({top:sonarTrigger.start+(sonarTrigger.end-sonarTrigger.start)*(index+.66)/3,behavior:'smooth'});
          button.addEventListener('click',onClick);cleanup.push(()=>button.removeEventListener('click',onClick));
        });
        const track=$('.items-track'),viewport=$('.items-window');
        gsap.to(track,{x:()=>-(track.scrollWidth-viewport.clientWidth),ease:'none',scrollTrigger:{trigger:'.items-pin',start:'top 100px',end:()=>`+=${Math.max(800,track.scrollWidth-viewport.clientWidth)}`,pin:true,scrub:.65,invalidateOnRefresh:true}});
      } else {
        panels.forEach(panel=>{
          const timeline=gsap.timeline({scrollTrigger:{trigger:panel,start:'top 72%',end:'bottom 50%',scrub:.6}});
          timeline.fromTo(panel.querySelector('.scan-line'),{left:'0%'},{left:'100%',duration:1,ease:'none'},0);
          panel.querySelectorAll('.scan-spot').forEach((spot,i)=>timeline.fromTo(spot,{opacity:0},{opacity:1,duration:.15},.15+i*.22));
        });
      }
      const rig=$('.rig-line path'),rigLength=rig.getTotalLength();
      gsap.fromTo(rig,{strokeDasharray:rigLength,strokeDashoffset:rigLength},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.rig-diagram',start:'top 75%',end:'bottom 70%',scrub:.6}});
      $$('.rig-diagram li').forEach(step=>gsap.from(step.querySelector('.rig-step'),{opacity:0,y:24,duration:.6,scrollTrigger:{trigger:step,start:'top 83%',toggleActions:'play none none reverse'}}));
      gsap.from('.seven-days span',{opacity:.2,y:10,stagger:.1,scrollTrigger:{trigger:'.aftercare',start:'top 75%'}});
      const closingTrigger=ScrollTrigger.create({trigger:'.closing',start:'top 70%',end:'bottom bottom',invalidateOnRefresh:true,
        onUpdate:self=>window.DepthScene?.renderClosing(self.progress),
        onRefresh:self=>window.DepthScene?.renderClosing(self.progress)});
      window.DepthScene?.renderClosing(closingTrigger.progress);
      return()=>{cleanup.forEach(fn=>fn());document.body.classList.remove('motion-ready','surface-enhanced','closing-enhanced','sonar-enhanced','items-enhanced');$('.closing-photo img').style.removeProperty('transform');panels.forEach(p=>p.classList.remove('is-active'));};
    });
    ScrollTrigger.addEventListener('refresh',measure);
    const refresh=()=>ScrollTrigger.refresh();
    document.fonts.ready.then(refresh);
    $$('img').forEach(img=>{if(!img.complete)img.addEventListener('load',refresh,{once:true});});
    addEventListener('load',refresh,{once:true});
  }
  let resizeTimer;
  addEventListener('resize',()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(measure,180);});
  document.fonts.ready.then(measure);addEventListener('load',measure,{once:true});
  measure();startParticles();
})();
