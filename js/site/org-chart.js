/* 주요 부서 원형 조직도 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
/* 주요 부서 (원본 문구 그대로) */
const depts=KW_TEXT.depts;
const orgList=$('#orglist');
orgList.innerHTML=depts.map((d,i)=>`<div class="dept" data-i="${i}"><span class="ic" style="background:${d.c}"><svg viewBox="0 0 24 24">${d.i}</svg></span><div><h3>${d.n}</h3><ul>${d.l.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>`).join('');
const svg=$('#orgsvg');const C=260,R1=250,R0=150;
function arc(a0,a1){const p=(r,a)=>[C+r*Math.cos(a),C+r*Math.sin(a)];const [x0,y0]=p(R1,a0),[x1,y1]=p(R1,a1),[x2,y2]=p(R0,a1),[x3,y3]=p(R0,a0);return`M${x0} ${y0}A${R1} ${R1} 0 0 1 ${x1} ${y1}L${x2} ${y2}A${R0} ${R0} 0 0 0 ${x3} ${y3}Z`}
svg.innerHTML=depts.map((d,i)=>{const a0=Math.PI*(.75+i*.5)+.03,a1=Math.PI*(1.25+i*.5)-.03,am=(a0+a1)/2,tx=C+200*Math.cos(am),ty=C+200*Math.sin(am);
 return`<g class="seg" data-i="${i}"><path d="${arc(a0,a1)}" fill="${d.c}"/><g transform="translate(${tx-14} ${ty-26}) scale(1.15)" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d.i}</g><text x="${tx}" y="${ty+22}" text-anchor="middle" fill="#fff" font-size="15" font-weight="700" font-family="IBM Plex Sans KR, sans-serif">${d.n}</text></g>`}).join('');
function focus(i){orgList.classList.toggle('focus',i!=null);document.querySelectorAll('.dept,.seg').forEach(el=>el.classList.toggle('on',+el.dataset.i===i))}
const hoverOK=matchMedia('(hover:hover) and (pointer:fine)');
document.querySelectorAll('.seg,.dept').forEach(el=>{el.addEventListener('pointerenter',e=>{if(!hoverOK.matches||e.pointerType==='touch')return;focus(+el.dataset.i)});el.addEventListener('pointerleave',e=>{if(!hoverOK.matches||e.pointerType==='touch')return;focus(null)});el.addEventListener('click',()=>{if(!hoverOK.matches)focus(null)})});
addEventListener('pointerdown',e=>{if(orgList.classList.contains('focus')&&!e.target.closest('.seg,.dept'))focus(null)},{passive:true});
})();
