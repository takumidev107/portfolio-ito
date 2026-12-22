const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let ticking=false;
function update(){
 document.body.classList.toggle('header-compact',scrollY>60);
 const image=document.querySelector('.catalog-hero>img');
 if(image)image.style.transform=reduced.matches?'none':`translateY(${Math.min(24,scrollY*.06)}px)`;
 ticking=false;
}
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});
reduced.addEventListener('change',update);
const observer=new IntersectionObserver(entries=>{for(const entry of entries)if(entry.isIntersecting){entry.target.classList.remove('enter-pending');entry.target.classList.add('enter-visible');observer.unobserve(entry.target);}},{threshold:.06});
function discover(){document.querySelectorAll('.advisor-card:not([data-observed])').forEach((card,i)=>{card.dataset.observed='true';if(!reduced.matches){card.style.setProperty('--enter-delay',`${i%3*90}ms`);card.classList.add('enter-pending');observer.observe(card);}});update();}
new MutationObserver(discover).observe(document.querySelector('#content'),{childList:true,subtree:true});
reduced.addEventListener('change',()=>{if(reduced.matches)document.querySelectorAll('.enter-pending').forEach(card=>card.classList.remove('enter-pending'));});
discover();
