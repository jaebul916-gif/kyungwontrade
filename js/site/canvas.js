/* 편직 패턴·노을 캔버스, 비전 삼각형, 영상 재생 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
/* 캔버스 */
function fit(c){const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);c.width=r.width*d;c.height=r.height*d;const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);return{x,w:r.width,h:r.height}}
const knit=$('#knit');let K,mx=-999,my=-999;
knit.parentElement.addEventListener('pointermove',e=>{const r=knit.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
knit.parentElement.addEventListener('pointerleave',()=>{mx=my=-999});
function drawKnit(t){const{x,w,h}=K;x.clearRect(0,0,w,h);const s=w<700?18:24,ink=css('--ink'),ind=css('--indigo');
 const cols=Math.ceil(w/s)+2,rows=Math.ceil(h/(s*.8))+2,off=(scrollY*.15)%(s*.8);
 for(let r=0;r<rows;r++){const y=r*s*.8-off;for(let c=0;c<cols;c++){const X=c*s-(r%2?s/2:0);const base=Math.max(0,(X/w-.35))*1.25;const d=Math.hypot(X-mx,y-my),hov=Math.max(0,1-d/160);const wave=Math.sin(t*.0012+c*.35+r*.22)*.5+.5;const a=Math.min(.75,base*(.28+.25*wave)+hov*.7);if(a<.02)continue;const lift=hov*6;
  x.strokeStyle=hov>.05?ind:ink;x.globalAlpha=a;x.lineWidth=1.4;x.lineCap='round';x.beginPath();x.moveTo(X-s*.32,y-s*.3-lift);x.quadraticCurveTo(X-s*.1,y+s*.15,X,y+s*.32-lift*.5);x.quadraticCurveTo(X+s*.1,y+s*.15,X+s*.32,y-s*.3-lift);x.stroke()}}x.globalAlpha=1}
const sunset=$('#sunset');let SS;
const parts=Array.from({length:90},()=>({x:Math.random(),y:Math.random()*.6,r:Math.random()*1.8+.4,s:Math.random()*.4+.1}));
function drawSunset(t){const{x,w,h}=SS;const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2e4a6b');g.addColorStop(.5,'#b9774a');g.addColorStop(.62,'#f2b36b');g.addColorStop(.63,'#1c2431');g.addColorStop(1,'#0c1017');x.fillStyle=g;x.fillRect(0,0,w,h);
 const sx=w*.55,sy=h*.62;const rg=x.createRadialGradient(sx,sy,0,sx,sy,h*.5);rg.addColorStop(0,'rgba(255,236,190,.95)');rg.addColorStop(.15,'rgba(255,200,130,.5)');rg.addColorStop(1,'rgba(255,180,120,0)');x.fillStyle=rg;x.fillRect(0,0,w,h);
 for(let i=0;i<18;i++){const y=sy+4+i*i*.9;x.strokeStyle=`rgba(255,210,150,${.35-i*.018})`;x.lineWidth=1;x.beginPath();const ww=(60+i*14)*(1+Math.sin(t*.002+i)*.1);x.moveTo(sx-ww,y);x.lineTo(sx+ww,y);x.stroke()}
 parts.forEach(p=>{const yy=(p.y*h*.62-(t*.01*p.s)%(h*.62)+h*.62)%(h*.62);x.fillStyle=`rgba(255,240,210,${.25+p.r*.2})`;x.beginPath();x.arc(p.x*w+Math.sin(t*.001+p.y*10)*6,yy,p.r,0,7);x.fill()})}
function drawTri(){const tri=$('#tri'),p=$('#triPath');const tr=tri.getBoundingClientRect();const o=[...tri.querySelectorAll('.orb')].map(o=>{const r=o.getBoundingClientRect();return[r.left-tr.left+r.width/2,r.top-tr.top+r.height/2]});p.setAttribute('d',`M${o[0]} L${o[1]} L${o[2]} Z`)}
function sizeAll(){K=fit(knit);SS=sunset?fit(sunset):null;drawTri()}
const vis=new Map(),io=new IntersectionObserver(es=>es.forEach(e=>vis.set(e.target,e.isIntersecting)));
[knit,...(sunset?[sunset]:[])].forEach(c=>{vis.set(c,true);io.observe(c)});
const vband=$('#shipvid');if(vband){const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const p=vband.play();if(p&&p.catch)p.catch(()=>{})}else vband.pause()}),{threshold:.05});vio.observe(vband)}
function frame(t){if(vis.get(knit))drawKnit(t);if(sunset&&vis.get(sunset))drawSunset(t);if(!reduce)requestAnimationFrame(frame)}
sizeAll();requestAnimationFrame(frame);
addEventListener('resize',()=>{sizeAll();if(reduce)frame(0)});
if(document.fonts)document.fonts.ready.then(()=>{sizeAll();if(reduce)frame(0)});
})();
