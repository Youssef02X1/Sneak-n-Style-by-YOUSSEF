// Sidebar toggle
document.getElementById("menu-btn").addEventListener("click", () => {
  const sidebar = document.getElementById("sidebar");
  sidebar.style.right = sidebar.style.right === "0px" ? "-200px" : "0px";
});

// Galerie produits
function showGallery(product) {
  let gallery = product.querySelector(".gallery");
  gallery.style.display = gallery.style.display === "block" ? "none" : "block";
}

// Panier d'achat
const STORAGE_KEY = 'cart_v1';
const phone = "221785194760"; // Ton numéro WhatsApp

function loadCart(){ return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
function saveCart(c){ localStorage.setItem(STORAGE_KEY, JSON.stringify(c)); }
function money(x){ return x.toLocaleString('fr-FR') + " FCFA"; }

let cart = loadCart();
const cartItemsEl=document.getElementById('cart-items');
const cartTotalEl=document.getElementById('cart-total');
const cartCountEl=document.getElementById('cart-count');

function render(){
    cartItemsEl.innerHTML='';
  cart.forEach(it=>{
    let row=document.createElement('div');
    row.className='cart-item';
    row.innerHTML=`
      <img src="${it.image}" alt="${it.name}">
      <div><div class="title">${it.name}</div>
      <div class="price">${money(it.price)} • Sous-total: ${money(it.price*it.qty)}</div></div>
      <div class="item-right">
        <div class="qty">
          <button data-action="dec" data-id="${it.id}">−</button>
          <input type="text" value="${it.qty}" data-id="${it.id}">
          <button data-action="inc" data-id="${it.id}">+</button>
        </div>
        <button class="btn-remove" data-action="remove" data-id="${it.id}">✕</button>
      </div>`;
    cartItemsEl.appendChild(row);
  });

  let total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  cartTotalEl.textContent=money(total);
  cartCountEl.textContent=cart.reduce((s,i)=>s+i.qty,0);
  saveCart(cart);
}

function add(product){
  let it=cart.find(i=>i.id===product.id);
  if(it){it.qty++}else{cart.push({...product,qty:1})}
  render();
}

document.addEventListener('click',e=>{
  if(e.target.classList.contains('btn-add')){
    add({id:e.target.dataset.id,name:e.target.dataset.name,
         price:parseInt(e.target.dataset.price),image:e.target.dataset.image});
  }
  if(e.target.dataset.action==='inc'){
    let it=cart.find(i=>i.id===e.target.dataset.id); if(it){it.qty++;render();}
  }
  if(e.target.dataset.action==='dec'){
    let it=cart.find(i=>i.id===e.target.dataset.id); if(it&&it.qty>1){it.qty--;render();}
  }
  if(e.target.dataset.action==='remove'){
    cart=cart.filter(i=>i.id!==e.target.dataset.id); render();
  }
});

document.addEventListener('input',e=>{
  if(e.target.matches('input[data-id]')){
    let it=cart.find(i=>i.id===e.target.dataset.id);
    if(it){it.qty=Math.max(1,parseInt(e.target.value)||1);render();}
  }
});

document.getElementById('cart-clear').onclick=()=>{if(confirm("Vider le panier ?")){cart=[];render();}};
document.getElementById('cart-order').onclick=()=>{
  if(cart.length===0){alert("Votre panier est vide !");return;}
  let msg="🛒 Nouvelle commande:%0A";
  cart.forEach(it=>{msg += `${it.name} x${it.qty} = ${money(it.price * it.qty)}%0A`;});
  msg += `%0ATotal: ${cartTotalEl.textContent}`;
  window.open(`https://wa.me/221779913729?text=Bonjour%20je%20veux%20commander%20vos%20produits`);
};

render();