/* 헤더 햄버거 메뉴 + 주소 복사 버튼 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
/* 헤더/메뉴/복사 */
const hdr=$('#hdr'),menu=$('#menu'),burger=$('#burger');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');burger.setAttribute('aria-expanded',false)}));
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',()=>{
 const t=b.dataset.copy,o=b.textContent,done=()=>{b.textContent=KW_TEXT.copied;setTimeout(()=>b.textContent=o,1400)};
 const sel=()=>{const v=b.previousElementSibling;const r=document.createRange();r.selectNodeContents(v);const s=getSelection();s.removeAllRanges();s.addRange(r)};
 if(navigator.clipboard)navigator.clipboard.writeText(t).then(done).catch(sel);else sel();
}));
})();
