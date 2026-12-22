// The opening never locks scrolling or focus. Any deliberate input completes it.
export function mountOpening(gsap, reduced, onTime=()=>{}) {
  const hero=document.querySelector('.hero');
  let seen=false;
  try{seen=sessionStorage.getItem('morinoha-dawn')==='seen';sessionStorage.setItem('morinoha-dawn','seen');}catch{/* Private storage may be unavailable. */}
  let timeline;
  const inputs=['wheel','touchstart','pointerdown','keydown','scroll'];
  const detach=()=>inputs.forEach(type=>window.removeEventListener(type,finish));
  function finish(){
    timeline?.progress(1);hero.classList.remove('is-opening');
    hero.querySelectorAll('.clock-before,.clock-after').forEach(el=>el.style.removeProperty('transform'));detach();
    onTime('09:00');
  }
  if(reduced||!gsap||scrollY>30){finish();return {finish,destroy:detach};}
  hero.classList.add('is-opening');
  onTime('08:59');
  const duration=seen ? .45 : 2;
  timeline=gsap.timeline({onComplete:finish});
  timeline.fromTo('.clock-before',{y:0,yPercent:0},{y:0,yPercent:-110,duration:duration*.2,ease:'power2.inOut'},duration*.2)
    .fromTo('.clock-after',{y:0,yPercent:110},{y:0,yPercent:0,duration:duration*.2,ease:'power2.inOut'},duration*.2)
    .fromTo('.dawn-wall',{opacity:1},{opacity:0,duration:duration*.55,ease:'power2.inOut'},duration*.35)
    .call(()=>onTime('09:00'),[],duration*.4)
    .fromTo('.hero-window picture',{filter:'brightness(.55) saturate(.4)',clipPath:'inset(0 0 0 100%)'},{filter:'brightness(1) saturate(1)',clipPath:'inset(0 0 0 0%)',duration:duration*.65,ease:'power3.inOut'},duration*.3)
    .fromTo('.hero-letter',{opacity:0,y:20,filter:'blur(3px)'},{opacity:1,y:0,filter:'blur(0px)',stagger:{amount:duration*.23},duration:duration*.38,ease:'power2.out'},duration*.39)
    .fromTo('.hero-description,.hero-copy>.button,.hero-copy>.text-link,.hero-bottom',{opacity:0,y:8},{opacity:1,y:0,stagger:duration*.04,duration:duration*.23,ease:'power2.out'},duration*.64);
  inputs.forEach(type=>window.addEventListener(type,finish,{passive:true}));
  return {finish,destroy(){detach();timeline?.kill();hero.classList.remove('is-opening');}};
}
