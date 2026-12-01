/* 인증 마크 카드 설명 모달 */
(()=>{
const {reduce,css,hasGsap,$}=KW;
/* 인증 마크 카드: 클릭하면 설명 모달 */
const certDlg=document.getElementById('cert-dlg');
if(certDlg){
 const cdImg=certDlg.querySelector('.cert-dlg-img'),cdTitle=certDlg.querySelector('.cert-dlg-title'),cdSub=certDlg.querySelector('.cert-dlg-sub'),cdText=certDlg.querySelector('.cert-dlg-text'),cdX=certDlg.querySelector('.cert-dlg-x');
 document.querySelectorAll('.cert-card').forEach(c=>{
  c.addEventListener('click',()=>{cdImg.src=c.dataset.img;cdImg.alt=(c.dataset.title||'')+' logo';cdTitle.textContent=c.dataset.title;cdSub.textContent=c.dataset.sub||'';cdText.textContent=c.dataset.desc;certDlg.showModal();});
 });
 cdX.addEventListener('click',()=>certDlg.close());
 certDlg.addEventListener('click',e=>{if(e.target===certDlg)certDlg.close()});
}
})();
