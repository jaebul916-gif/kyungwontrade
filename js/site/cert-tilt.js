/* 인증서 3D 틸트 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
/* 인증서 3D 틸트 */
document.querySelectorAll('.tilt').forEach(el=>{el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect();const px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(900px) rotateY(${px*10}deg) rotateX(${-py*10}deg) scale(1.02)`});el.addEventListener('pointerleave',()=>el.style.transform='')});
})();
