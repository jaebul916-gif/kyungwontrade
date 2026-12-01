/* 공통 도우미: 다른 js/site/*.js 파일들이 KW.reduce, KW.css, KW.hasGsap, KW.$ 로 사용 */
(()=>{
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
const hasGsap=typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined';
const $=s=>document.querySelector(s);
window.KW={reduce,css,hasGsap,$};
})();
