// pagamentos.js - comportamentos menores para a página de pagamentos (ex: acessibilidade do botão PIX)
document.addEventListener('click', function(e){
  if(e.target.matches('.pix-btn')){
    const backdrop = document.querySelector('.pix-modal-backdrop');
    if(backdrop) backdrop.setAttribute('aria-hidden','false');
  }
});
function closePixModal(){ const b=document.querySelector('.pix-modal-backdrop'); if(b) b.setAttribute('aria-hidden','true'); }
