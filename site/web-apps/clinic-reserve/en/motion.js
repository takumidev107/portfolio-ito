import {t,isEnglish} from './i18n.js?v=9049f44f38db';
import {createShadows,wallColor} from './shadows.js?v=9049f44f38db';
import {mountOpening} from './opening.js?v=9049f44f38db';
import {chapters as chapterNames} from './home.js?v=9049f44f38db';

export function mountMotion(){
  const {gsap,ScrollTrigger,Lenis}=window,root=document.documentElement;
  const media=matchMedia('(prefers-reduced-motion: reduce)'),small=matchMedia('(max-width: 700px)');
  const clockButton=document.querySelector('#clock-toggle'),menu=document.querySelector('#chapter-menu');
  let cleanup=()=>{},scroller=null,opening=null;
  const toggle=()=>{menu.hidden=!menu.hidden;clockButton.setAttribute('aria-expanded',String(!menu.hidden));};
  const close=e=>{if(e.key==='Escape'&&!menu.hidden){menu.hidden=true;clockButton.setAttribute('aria-expanded','false');clockButton.focus();}};
  const outside=e=>{if(!e.target.closest('.sundial')&&!menu.hidden){menu.hidden=true;clockButton.setAttribute('aria-expanded','false');}};
  clockButton.addEventListener('click',toggle);document.addEventListener('keydown',close);document.addEventListener('click',outside);
  function start(){
    cleanup();const reduced=media.matches,mobile=small.matches;
    document.body.classList.toggle('reduced-day',reduced);
    const shadow=reduced?null:createShadows(document.querySelector('#leaf-shadows'));
    const chapters=[...document.querySelectorAll('[data-hour]')],digits=[...document.querySelectorAll('.digit-reel')];
    const shelter={value:0};let lastY=scrollY,clockValue='',introTime='08:59';
    const showClock=(time,id)=>{
      const name=chapterNames.find(c=>c[0]===id)?.[2]||t("開院");
      if(time!==clockValue){[...time.replace(':','')].forEach((n,i)=>{digits[i].style.transition=clockValue?'':'none';digits[i].style.transform=`translateY(-${Number(n)*1.15}em)`;});clockValue=time;}
      document.querySelector('#clock-chapter').textContent=name;document.querySelector('#day-clock').setAttribute('aria-label',time);clockButton.setAttribute('aria-label',`${time} ${name}${t("・一日の目次を開く")}`);
    };
    const update=()=>{
      const focus=scrollY+innerHeight*.4;
      const points=chapters.map(el=>{const heading=el.querySelector('.chapter-heading')||el;return {y:heading.getBoundingClientRect().top+scrollY,h:+el.dataset.hour,id:el.id};});
      let hour=9,id='home';
      for(let i=0;i<points.length;i++)if(focus>=points[i].y){const next=points[i+1];id=points[i].id;hour=next?points[i].h+(next.h-points[i].h)*Math.max(0,Math.min(1,(focus-points[i].y)/Math.max(1,next.y-points[i].y))):18;}
      showClock(id==='home'&&introTime?introTime:chapterNames.find(c=>c[0]===id)[1],id);
      const angle=Math.PI-(hour-9)/9*Math.PI,sun=document.querySelector('#sun-position');sun.setAttribute('cx',60+Math.cos(angle)*50);sun.setAttribute('cy',55-Math.sin(angle)*50);
      root.style.setProperty('--wall',`rgb(${wallColor(hour)})`);root.style.setProperty('--day-warmth',String((hour-9)/9));
      shadow?.setHour(hour);
      const about=document.querySelector('#about').getBoundingClientRect();
      shadow?.setShelter(about.top<innerHeight&&about.bottom>0?shelter.value:0);
      const header=document.querySelector('.site-header');if(Math.abs(scrollY-lastY)>5){const hidden=!reduced&&scrollY>180&&scrollY>lastY&&!header.contains(document.activeElement)&&menu.hidden&&!clockButton.contains(document.activeElement);header?.classList.toggle('header-hidden',hidden);document.body.classList.toggle('header-away',hidden);lastY=scrollY;}
    };
    addEventListener('scroll',update,{passive:true});
    let context,lenis,tick;
    cleanup=()=>{removeEventListener('scroll',update);opening?.destroy();opening=null;shadow?.destroy();context?.revert();if(tick)gsap.ticker.remove(tick);lenis?.destroy();scroller=null;document.body.classList.remove('header-away');};
    if(!reduced&&gsap&&ScrollTrigger&&Lenis){
      gsap.registerPlugin(ScrollTrigger);lenis=new Lenis({duration:1.0,smoothWheel:true,anchors:false});scroller=lenis;
      lenis.on('scroll',ScrollTrigger.update);tick=time=>lenis.raf(time*1000);gsap.ticker.add(tick);
      context=gsap.context(()=>{});context.add(()=>{
        opening=mountOpening(gsap,false,time=>{introTime=time==='08:59'?time:null;update();});
        gsap.to('.hero-window img',{yPercent:9,scale:1.1,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
        const about=gsap.timeline({scrollTrigger:{trigger:'.about-pin',start:mobile?'top 75%':'top 90px',end:mobile?'bottom 65%':()=>`+=${innerHeight*.65}`,pin:!mobile,scrub:.65,onUpdate:update}});
        about.fromTo('.soft-light',{opacity:1,scale:1.08},{opacity:0,scale:1.25,duration:2},0)
          .to(shelter,{value:1,duration:2},0)
          .fromTo('.story-line',{opacity:.16},{opacity:1,stagger:.14,duration:.55},.3)
          .fromTo('.promises>div',{opacity:.3},{opacity:1,stagger:.12,duration:.5},1.2);
        if(mobile){
          // In normal document flow: no pin spacer and no horizontal translation.
          gsap.to('.minute-hand',{rotation:360,ease:'none',scrollTrigger:{trigger:'.visit-track',start:'top 35%',end:'bottom 55%',scrub:.5}});
        }else{
          const visit=document.querySelector('.visit-track'),distance=()=>Math.max(0,visit.scrollWidth-visit.parentElement.clientWidth);
          const journey=gsap.timeline({scrollTrigger:{trigger:'.visit-pin',start:'top 90px',end:()=>`+=${distance()}`,pin:true,scrub:.7,invalidateOnRefresh:true}});
          journey.to(visit,{x:()=>-distance(),ease:'none'},0).to('.minute-hand',{rotation:360,ease:'none'},0);
        }
        gsap.fromTo('.noon-window',{clipPath:'inset(0% 0%)'},{clipPath:'inset(7% 10%)',ease:'none',scrollTrigger:{trigger:'.noon',start:'top bottom',end:'center center',scrub:1}});
        gsap.fromTo('.noon-window img',{scale:1.12},{scale:1,ease:'none',scrollTrigger:{trigger:'.noon',start:'top bottom',end:'center center',scrub:1}});
        const gallery=document.querySelector('.gallery-track');
        gsap.to(gallery,{x:()=>-(gallery.scrollWidth-gallery.parentElement.clientWidth),ease:'none',scrollTrigger:{trigger:'.gallery-pin',start:'top 88px',end:()=>`+=${gallery.scrollWidth-gallery.parentElement.clientWidth}`,pin:true,scrub:.7,invalidateOnRefresh:true}});
        gsap.utils.toArray('[data-parallax]').forEach(el=>gsap.fromTo(el,{y:+el.dataset.parallax*(mobile ? .4 : 1)},{y:-el.dataset.parallax*(mobile ? .4 : 1),ease:'none',scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:1}}));
        gsap.utils.toArray('.photo-window:not(.hero-window):not(.visit-photo)').forEach(el=>gsap.from(el,{clipPath:'inset(5% 0 5% 100%)',duration:1,ease:'power2.inOut',scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
        gsap.utils.toArray('[data-lines]').forEach(el=>gsap.from(el,{opacity:.2,y:15,duration:.7,scrollTrigger:{trigger:el,start:'top 94%',once:true}}));
        const route=document.querySelector('.map-route'),length=route.getTotalLength();gsap.fromTo(route,{strokeDasharray:length,strokeDashoffset:length},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'.route-map',start:'top 80%',end:'bottom 45%',scrub:1}});
        gsap.utils.toArray('[data-count]').forEach(el=>{const n={value:0};gsap.to(n,{value:+el.dataset.count,duration:1,onUpdate:()=>el.textContent=Math.round(n.value),scrollTrigger:{trigger:el,start:'top 95%',once:true}});});
      });
      ScrollTrigger.refresh();
    }else opening=mountOpening(gsap,true,()=>{introTime=null;});
    update();
  }
  try{start();}catch(error){cleanup();clockButton.removeEventListener('click',toggle);document.removeEventListener('keydown',close);document.removeEventListener('click',outside);throw error;}media.addEventListener('change',start);small.addEventListener('change',start);
  return {
    scrollTo(id,immediate=false){
      const target=document.getElementById(id);if(!target)return;opening?.finish();menu.hidden=true;clockButton.setAttribute('aria-expanded','false');
      const pin=target.querySelector('.about-pin,.visit-pin,.gallery-pin'),trigger=window.ScrollTrigger?.getAll().find(t=>t.pin===pin);
      const y=trigger?trigger.start:target.getBoundingClientRect().top+scrollY-88;
      if(scroller)scroller.scrollTo(y,{immediate,force:true});else window.scrollTo({top:y,behavior:media.matches||immediate?'instant':'smooth'});
    },
    destroy(){cleanup();media.removeEventListener('change',start);small.removeEventListener('change',start);clockButton.removeEventListener('click',toggle);document.removeEventListener('keydown',close);document.removeEventListener('click',outside);root.style.removeProperty('--wall');root.style.removeProperty('--day-warmth');document.body.classList.remove('reduced-day');}
  };
}
