/* 연혁 연대 칸 + 4분할 흑백→컬러 배경 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
/* 연혁 (원본 그대로) */
const eras=KW_TEXT.eras;
const track=$('#htrack');
track.innerHTML=eras.map((r,i)=>`<article class="era"><div class="era-head"><div class="era-top"><span class="era-no">${String(i+1).padStart(2,'0')}</span><span class="era-rule" aria-hidden="true"></span><span class="era-tag">${r.g}</span></div><div class="yr">${r.y}</div><div class="tt">${r.t}</div></div><ol class="events">${r.e.map(e=>`<li><time>${e[0]}</time><span>${e[1]}</span></li>`).join('')}</ol></article>`).join('');

/* 연혁: 연대별 4분할 공장 사진 배경(과거 흑백 → 현재 컬러) + 연도 칸 호버 시 해당 조각 컬러 */
(function(){
 const sec=document.getElementById('history'),bg=sec&&sec.querySelector('.h-bg');if(!bg)return;
 const photos=(bg.dataset.photos||'').split(',').map(function(s){return s.trim()}).filter(Boolean);if(!photos.length)return;
 const eraEls=[].slice.call(document.querySelectorAll('#htrack .era'));
 const N=4,wide=matchMedia('(min-width:1024px)'),canHover=matchMedia('(hover:hover) and (pointer:fine)'),hbReduce=matchMedia('(prefers-reduced-motion: reduce)');
 const strips=[],layers=[];
 for(let i=0;i<N;i++){
  const s=document.createElement('div');s.className='h-strip';s.dataset.i=i;
  const inner=document.createElement('div');inner.className='h-strip-in';
  photos.forEach(function(p,k){const l=document.createElement('div');l.className='h-ph'+(k?'':' on');l.dataset.src=p;inner.appendChild(l);layers.push(l)});
  s.appendChild(inner);bg.appendChild(s);strips.push({el:s,inner:inner});
 }
 /* 조각 경계를 실제 연도 칸 사이(간격 가운데)에 맞춤 — 4칸(데스크톱)·2칸(태블릿)·1칸(모바일) 모두 연대별 1조각 */
 function cuts(vals,ends,full){const u=[];vals.forEach(function(v,i){if(!u.some(function(x){return Math.abs(x.s-v)<2}))u.push({s:v,e:ends[i]});else{const x=u.find(function(x){return Math.abs(x.s-v)<2});x.e=Math.max(x.e,ends[i])}});u.sort(function(a,b){return a.s-b.s});const b=[0];for(let i=1;i<u.length;i++)b.push((u[i-1].e+u[i].s)/2);b.push(full);return{u:u,b:b}}
 function layout(){
  if(eraEls.length!==N)return;
  const sr=sec.getBoundingClientRect(),W=sr.width,H=sr.height,r=eraEls.map(function(e){const q=e.getBoundingClientRect();return{l:q.left-sr.left,r:q.right-sr.left,t:q.top-sr.top,b:q.bottom-sr.top}});
  const cx=cuts(r.map(function(q){return q.l}),r.map(function(q){return q.r}),W),cy=cuts(r.map(function(q){return q.t}),r.map(function(q){return q.b}),H);
  strips.forEach(function(s,i){
   const ci=cx.u.findIndex(function(x){return Math.abs(x.s-r[i].l)<2}),ri=cy.u.findIndex(function(x){return Math.abs(x.s-r[i].t)<2});
   const x0=cx.b[ci],x1=cx.b[ci+1],y0=ri===0?0:cy.b[ri],y1=cy.b[ri+1];
   s.el.style.left=x0+'px';s.el.style.width=(x1-x0)+'px';s.el.style.top=y0+'px';s.el.style.height=(y1-y0)+'px';
   s.inner.style.left=(-x0)+'px';s.inner.style.width=W+'px';s.inner.style.top=(-y0)+'px';s.inner.style.height=H+'px';
  });
 }
 layout();
 if(window.ResizeObserver)new ResizeObserver(layout).observe(sec);else addEventListener('resize',layout);
 if(wide.addEventListener)wide.addEventListener('change',layout);
 /* 마우스: 올린 연대 조각만 컬러, 나머지 칸은 살짝 흐리게 */
 const track=document.getElementById('htrack');
 let cur=null;
 function focusEra(n){cur=n;strips.forEach(function(s,i){s.el.classList.toggle('on',i===n)});eraEls.forEach(function(e,i){e.classList.toggle('on',i===n)});track.classList.toggle('dim',n!=null)}
 eraEls.forEach(function(e,i){e.addEventListener('pointerenter',function(ev){if(!canHover.matches||ev.pointerType!=='mouse')return;focusEra(i)})});
 track.addEventListener('pointerleave',function(ev){if(ev.pointerType==='mouse')focusEra(null)});
 /* 터치(모바일·태블릿): 스크롤하면 화면 가운데 온 연대가 컬러로, 탭하면 그 연대가 컬러로 */
 let tapLock=0,raf=0;
 function centered(){
  const mid=innerHeight/2,sr=sec.getBoundingClientRect();if(sr.bottom<0||sr.top>innerHeight)return null;
  let best=null,bd=1e9;eraEls.forEach(function(e,i){const q=e.getBoundingClientRect();if(q.bottom<innerHeight*.15||q.top>innerHeight*.85)return;const d=q.top<=mid&&q.bottom>=mid?0:Math.min(Math.abs(q.top-mid),Math.abs(q.bottom-mid));if(d<bd){bd=d;best=i}});return best;
 }
 function onScroll(){if(canHover.matches||raf)return;raf=requestAnimationFrame(function(){raf=0;if(Date.now()<tapLock)return;const n=centered();if(n!==cur)focusEra(n)})}
 addEventListener('scroll',onScroll,{passive:true});
 eraEls.forEach(function(e,i){e.addEventListener('click',function(){if(canHover.matches)return;tapLock=Date.now()+700;focusEra(i)})});
 if(canHover.addEventListener)canHover.addEventListener('change',function(){focusEra(null);onScroll()});
 /* 사진 교대(기존 6장, 10초 간격·3초 전환) — 화면 근처에 올 때만 로드·재생 */
 let loaded=false,hbI=0,hbTimer=null;
 function load(){if(loaded)return;loaded=true;layers.forEach(function(l){l.style.backgroundImage='url("'+l.dataset.src+'")'})}
 function hbShow(n){hbI=n;layers.forEach(function(l,k){l.classList.toggle('on',k%photos.length===n)})}
 function hbStart(){if(hbTimer||hbReduce.matches||photos.length<2)return;hbTimer=setInterval(function(){hbShow((hbI+1)%photos.length)},10000)}
 function hbStop(){if(hbTimer){clearInterval(hbTimer);hbTimer=null}}
 new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){load();hbStart()}else hbStop()})},{rootMargin:'600px 0px'}).observe(sec);
 if(hbReduce.addEventListener)hbReduce.addEventListener('change',function(){hbStop();hbReduce.matches?hbShow(0):hbStart()});
})();
})();
