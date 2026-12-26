
const $=s=>document.querySelectorAll(s),m=document.getElementById('menu'),n=document.querySelector('nav');
m.onclick=()=>m.setAttribute('aria-expanded',n.classList.toggle('open'));$('details').forEach(d=>d.ontoggle=()=>d.open&&$('details').forEach(o=>o!==d&&(o.open=false)));
$('[data-d]').forEach(b=>b.onclick=()=>document.querySelector('.track')?.scrollBy({left:b.dataset.d*320,behavior:'smooth'}));
if(window.gsap&&window.ScrollTrigger&&!matchMedia('(prefers-reduced-motion:reduce)').matches){gsap.registerPlugin(ScrollTrigger);
if(document.querySelector('.hero')){gsap.from('.hero h1,.hero p,.hero .btn',{y:60,opacity:0,filter:'blur(12px)',duration:1.1,stagger:.18});
gsap.fromTo('.bg',{scale:1.15},{scale:1,duration:6});
gsap.to('.bg',{yPercent:6,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});}else gsap.from('.top>*',{y:40,opacity:0,filter:'blur(8px)',stagger:.12});
$('section:not(.hero,.top)').forEach(s=>gsap.from(s.querySelectorAll('h2,h3,p,li,.frame'),{y:40,opacity:0,duration:.8,stagger:.06,scrollTrigger:{trigger:s,start:'top 80%'}}));
$('.btn').forEach(b=>{b.onpointermove=e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.x-r.width/2)*.2,y:(e.clientY-r.y-r.height/2)*.3})};b.onpointerleave=()=>gsap.to(b,{x:0,y:0})})}
