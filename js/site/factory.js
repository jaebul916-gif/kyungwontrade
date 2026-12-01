/* 공장 사진 슬라이드 + 설비 표 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
/* FACTORY 국내공장: 사진 슬라이드 + 설비 표 (원본 그대로) */
document.querySelectorAll('.gallery').forEach(g=>{
 const photos=g.dataset.photos.split(','),alt=g.dataset.alt,track=g.querySelector('.g-track'),count=g.querySelector('.g-count'),prev=g.querySelector('.g-prev'),next=g.querySelector('.g-next');
 track.innerHTML=photos.map((f,i)=>`<figure class="g-slide${i?'':' in'}"><img src="${f.trim()}" alt="${alt} ${i+1}" loading="${i?'lazy':'eager'}"></figure>`).join('');
 const slides=[...track.children];let gi=0;
 const upd=()=>{count.textContent=String(gi+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');prev.disabled=gi===0;next.disabled=gi===slides.length-1;slides.forEach((s,i)=>s.classList.toggle('in',i===gi))};
 const go=i=>{gi=Math.max(0,Math.min(slides.length-1,i));track.scrollTo({left:slides[gi].offsetLeft-track.offsetLeft,behavior:reduce?'auto':'smooth'});upd()};
 prev.addEventListener('click',()=>go(gi-1));next.addEventListener('click',()=>go(gi+1));
 track.addEventListener('scroll',()=>{const i=Math.round(track.scrollLeft/track.clientWidth);if(i!==gi){gi=i;upd()}},{passive:true});
 upd();
 // 자동 넘김: 4초마다 다음 사진, 마지막 다음은 처음으로. 마우스를 올리거나 화면 밖이면 멈춤
 const pauseB=g.querySelector('.g-pause');
 if(slides.length>1&&!reduce){let hover=false,seen=false,timer=null,playing=true;
  g.addEventListener('pointerenter',()=>hover=true);g.addEventListener('pointerleave',()=>hover=false);
  g.addEventListener('focusin',()=>hover=true);g.addEventListener('focusout',()=>hover=false);
  new IntersectionObserver(es=>es.forEach(e=>seen=e.isIntersecting)).observe(g);
  const play=()=>{if(timer)return;timer=setInterval(()=>{if(!hover&&seen&&!document.hidden)go(gi===slides.length-1?0:gi+1)},4000)};
  const pause=()=>{if(timer){clearInterval(timer);timer=null}};
  const sync=()=>{if(!pauseB)return;const l=playing?pauseB.dataset.pause:pauseB.dataset.play;pauseB.setAttribute('aria-pressed',String(!playing));pauseB.setAttribute('aria-label',l);pauseB.title=l};
  if(pauseB){pauseB.addEventListener('click',()=>{playing=!playing;playing?play():pause();sync()});sync()}
  play();
 }else if(pauseB){pauseB.hidden=true}
});
const capRows=[['200N S/C',246,1500000],['132N S/C, TERRY M/C',120,750000],['168N S/C',110,700000],['120N S/C',40,250000],['144N S/C',40,250000],['200N D/C',70,450000],['168N D/C',114,700000],['84N D/C (72N D/C, 96N D/C)',64,400000]];
$('#captable tbody').innerHTML=capRows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2].toLocaleString('en-US')} PRS<span class="bar" style="--w:${(r[2]/1500000*100).toFixed(1)}%"></span></td></tr>`).join('');
const capRowsOv=[['108~200N S/C',150,1200000],['132N S/C PILE',25,190000],['156N S/C PILE',25,190000]];
$('#captable-ov tbody').innerHTML=capRowsOv.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2].toLocaleString('en-US')} PRS<span class="bar" style="--w:${(r[2]/1200000*100).toFixed(1)}%"></span></td></tr>`).join('');
})();
