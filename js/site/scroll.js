/* 단어 리빌, 스크롤 진행바·메뉴 활성화, 부드러운 스크롤(Lenis), 앵커 이동 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
const hdr=$('#hdr'),menu=$('#menu');
/* 단어 리빌 */
const rv=$('#reveal');rv.innerHTML=rv.textContent.trim().split(/\s+/).map(w=>`<span class="w">${w}</span>`).join(' ');
const words=[...rv.querySelectorAll('.w')];

/* 스크롤 상태 */
const prog=$('#progress'),subLinks=[...document.querySelectorAll('#subnav a')];
const subIds=['overview','ceo','vision','history','cert','location'];
function onScroll(){const y=scrollY;hdr.classList.toggle('scrolled',y>10);
 prog.style.transform=`scaleX(${y/Math.max(1,document.documentElement.scrollHeight-innerHeight)})`;
 {const r=rv.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.3)));words.forEach((w,i)=>w.classList.toggle('lit',reduce||i/words.length<p))}
 let on=null;subIds.forEach(id=>{if(document.getElementById(id).getBoundingClientRect().top<innerHeight*.4)on=id});
 const bTop=$('#business').getBoundingClientRect().top,lTop=$('#location').getBoundingClientRect().top,outside=bTop<innerHeight*.4&&lTop>innerHeight*.4;
 $('.subnav').classList.toggle('away',outside);if(outside)on=null;
 let onMain=on&&on!=='location'?'company':null;['business','rnd','factory','factory-ov','press'].forEach(id=>{const r=document.getElementById(id).getBoundingClientRect();if(r.top<innerHeight*.6&&r.bottom>innerHeight*.2)onMain=id==='factory-ov'?'factory':id});
 subLinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+on));
 menu.querySelectorAll('a[data-sec]').forEach(a=>a.classList.toggle('on',a.dataset.sec===onMain));}
addEventListener('scroll',onScroll,{passive:true});onScroll();

let lenis=null;
if(!reduce&&typeof Lenis!=='undefined'){lenis=new Lenis({lerp:.1,smoothWheel:true});
 if(hasGsap){lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}else{(function r(t){lenis.raf(t);requestAnimationFrame(r)})(0)}}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{const id=a.getAttribute('href');if(KW_TEXT.blockEnglishAnchor&&id==='#english')return e.preventDefault();
 const el=id==='#top'?document.body:document.querySelector(id==='#company'?'#overview':id);if(!el)return;e.preventDefault();
 if(id==='#top'){try{history.replaceState(null,'',location.pathname+location.search)}catch(_){}}
 if(lenis)lenis.scrollTo(el,{offset:id==='#top'?0:-118,duration:1.4});else el.scrollIntoView({behavior:reduce?'auto':'smooth'});}));
})();
