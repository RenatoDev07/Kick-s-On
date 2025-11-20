
// PIX modal behavior (inserted by assistant)
function openPixModal() {
  var b = document.querySelector('.pix-modal-backdrop');
  if(!b){ console.warn('PIX modal backdrop not found'); return; }
  b.style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
function closePixModal() {
  var b = document.querySelector('.pix-modal-backdrop');
  if(!b) return;
  b.style.display = 'none';
  document.body.style.overflow = '';
}
document.addEventListener('click', function(e){
  if(e.target && e.target.matches && e.target.matches('.pix-btn, .pix-btn *')){
    openPixModal();
  }
  if(e.target && e.target.matches && (e.target.matches('.pix-modal-backdrop') || e.target.matches('.pix-modal .close') )){
    closePixModal();
  }
});
