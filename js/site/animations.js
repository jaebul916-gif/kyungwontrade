/* GSAP 스크롤 애니메이션 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
if(hasGsap&&!reduce){
 gsap.registerPlugin(ScrollTrigger);
 gsap.from('.hero h1 .ln span',{yPercent:110,duration:1.2,ease:'expo.out',stagger:.12,delay:.1});
 gsap.from('.hero .cta',{y:30,duration:1,ease:'power3.out',delay:.5});
 gsap.to('.hero h1',{yPercent:-18,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
 gsap.from('.prod',{y:80,rotate:()=>gsap.utils.random(-6,6),duration:1.1,ease:'expo.out',stagger:.08,immediateRender:false,scrollTrigger:{trigger:'#prodgrid',start:'top 85%'}});
 gsap.from('.seg',{scale:.94,rotate:-6,transformOrigin:'260px 260px',duration:1.2,ease:'expo.out',stagger:.12,immediateRender:false,scrollTrigger:{trigger:'#orgring',start:'top 80%'}});
 gsap.from('.dept',{x:32,duration:.9,ease:'power3.out',stagger:.08,immediateRender:false,scrollTrigger:{trigger:'#orglist',start:'top 80%'}});
 gsap.from('.ceo .letter > *',{y:24,duration:.8,ease:'power2.out',stagger:.06,immediateRender:false,scrollTrigger:{trigger:'.ceo .letter',start:'top 80%'}});
 gsap.from('.ceo .sign img',{clipPath:'inset(0 100% 0 0)',duration:1.8,ease:'power2.inOut',scrollTrigger:{trigger:'.ceo .sign',start:'top 92%'}});
 gsap.from('.vm',{y:60,duration:1,ease:'expo.out',stagger:.15,immediateRender:false,scrollTrigger:{trigger:'#tri',start:'top 80%'}});
 gsap.fromTo('#triPath',{strokeDashoffset:1200},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:'#tri',start:'top 80%',end:'bottom 50%',scrub:true}});
 gsap.fromTo('.vision-band',{clipPath:'inset(12% 8% 12% 8% round 28px)'},{clipPath:'inset(0% 0% 0% 0% round 28px)',ease:'none',scrollTrigger:{trigger:'.vision-band',start:'top bottom',end:'center center',scrub:true}});
 gsap.from('.wrap-feature .doc',{rotateY:-25,x:-60,duration:1.3,ease:'expo.out',immediateRender:false,scrollTrigger:{trigger:'.wrap-feature',start:'top 80%'}});
 gsap.from('.docs figure',{y:90,rotate:i=>[-5,2,6][i],duration:1.2,ease:'expo.out',stagger:.12,immediateRender:false,scrollTrigger:{trigger:'.docs',start:'top 85%'}});
 gsap.utils.toArray('.g-track').forEach(t=>gsap.from(t,{clipPath:'inset(10% 6% 10% 6% round 28px)',duration:1.4,ease:'expo.out',immediateRender:false,scrollTrigger:{trigger:t,start:'top 85%'}}));
 document.querySelectorAll('.cap-table').forEach(t=>{
  gsap.from(t.querySelectorAll('.bar'),{scaleX:0,duration:1.2,ease:'expo.out',stagger:.06,immediateRender:false,scrollTrigger:{trigger:t,start:'top 85%'}});
  gsap.from(t.querySelectorAll('tbody tr'),{x:24,duration:.8,ease:'power3.out',stagger:.05,immediateRender:false,scrollTrigger:{trigger:t,start:'top 85%'}});
 });
 [['#captotal',5000000],['#captotal-ov',1580000]].forEach(([sel,v0])=>{const el=$(sel);if(!el)return;const o={v:0};ScrollTrigger.create({trigger:el,start:'top 90%',once:true,onEnter:()=>gsap.to(o,{v:v0,duration:1.8,ease:'power2.out',onUpdate:()=>el.textContent=Math.round(o.v).toLocaleString('en-US')})})});
 gsap.utils.toArray('section h2').forEach(h=>gsap.from(h,{y:40,duration:1.1,ease:'expo.out',immediateRender:false,scrollTrigger:{trigger:h,start:'top 88%'}}));
 gsap.fromTo('#lo-t',{scale:.86,transformOrigin:'left bottom'},{scale:1,ease:'none',scrollTrigger:{trigger:'#location',start:'top bottom',end:'top 30%',scrub:true}});
 if(document.fonts)document.fonts.ready.then(()=>ScrollTrigger.refresh());
 addEventListener('load',()=>ScrollTrigger.refresh());
 setTimeout(()=>ScrollTrigger.refresh(),900);
 addEventListener('orientationchange',()=>setTimeout(()=>ScrollTrigger.refresh(),350));
 let vvT=0;if(window.visualViewport)visualViewport.addEventListener('resize',()=>{clearTimeout(vvT);vvT=setTimeout(()=>ScrollTrigger.refresh(),250)});
}
})();
