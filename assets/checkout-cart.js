// checkout-cart.js - renderiza o carrinho na página de checkout (remove apenas o número 4 no final do nome)
(function(){
  function getCart(){
    try{ return JSON.parse(localStorage.getItem('cart')||'[]') }catch(e){ return []; }
  }
  function stripTrailingModelNumber(name){
    // Remove apenas o número '4' no final do nome do produto, se existir
    return name.replace(/\s+4$/,'').trim();
  }
  function renderCart(){
    const area = document.getElementById('cartArea');
    if(!area) return;
    const cart = getCart();
    if(cart.length===0){
      area.innerHTML = '<p>Seu carrinho está vazio.</p>';
      return;
    }
    const ul = document.createElement('div');
    ul.className='cart-list';
    let total=0;
    cart.forEach(item=>{
      const qty = item.qty||1;
      const price = Number(item.price||0);
      total += qty*price;
      const nameClean = stripTrailingModelNumber(item.name||'');
      const div = document.createElement('div');
      div.className='cart-item';
      div.innerHTML = `
        <img src="${item.image||''}" alt="${nameClean}" style="width:80px;height:60px;object-fit:cover;border-radius:6px;margin-right:12px;"/>
        <div class="meta">
          <div class="name">${nameClean}</div>
          <div class="qty">Quantidade: ${qty}</div>
          <div class="price">R$ ${ (price*qty).toFixed(2) }</div>
        </div>
      `;
      div.style.display='flex';
      div.style.alignItems='center';
      div.style.marginBottom='12px';
      ul.appendChild(div);
    });
    const totalDiv = document.createElement('div');
    totalDiv.style.marginTop='12px';
    totalDiv.style.fontWeight='700';
    totalDiv.textContent = 'Total: R$ ' + total.toFixed(2);
    area.innerHTML='';
    area.appendChild(ul);
    area.appendChild(totalDiv);
  }
  document.addEventListener('DOMContentLoaded', renderCart);
  window.renderCart = renderCart;
})();