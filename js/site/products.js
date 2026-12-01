/* 생산제품 아이콘 그리드 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
/* 생산제품 (원본: 양말, 레깅스, 스타킹, 언더웨어, etc. 기타) */
const prods=KW_TEXT.prods;
$('#prodgrid').innerHTML=prods.map(p=>`<article class="prod"><svg viewBox="0 0 100 100" aria-hidden="true">${p[1]}</svg><h3>${p[0]}</h3></article>`).join('');
})();
