// Data awal
let users = JSON.parse(localStorage.getItem("users") || "[]");
let currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");

let cart = JSON.parse(localStorage.getItem("cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("wishlist") || "[]");
let orders = JSON.parse(localStorage.getItem("orders") || "[]");

// Produk demo
const products = [
  {id:1, name:"Keyboard Gaming", price:250000, img:"https://via.placeholder.com/200x150?text=Keyboard"},
  {id:2, name:"Mouse Wireless", price:120000, img:"https://via.placeholder.com/200x150?text=Mouse"},
  {id:3, name:"Headset RGB", price:300000, img:"https://via.placeholder.com/200x150?text=Headset"},
  {id:4, name:"Monitor 24inch", price:1500000, img:"https://via.placeholder.com/200x150?text=Monitor"},
];

// Load halaman
function loadPage(page){
  if(!currentUser && page!=="home"){ 
    alert("Silakan login dulu sebelum mengakses fitur ini!");
    openLogin(); return;
  }

  let c = document.getElementById("content");
  if(page==="home"){
    c.innerHTML = `<h2>Produk Tersedia</h2><div class="products">${products.map(p=>`
      <div class="card">
        <img src="${p.img}" alt="${p.name}">
        <h4>${p.name}</h4>
        <p>Rp ${p.price.toLocaleString()}</p>
        <button onclick="addCart(${p.id})">+ Keranjang</button>
        <button onclick="addWishlist(${p.id})">♡ Wishlist</button>
      </div>`).join("")}</div>`;
  }
  else if(page==="cart"){
    if(cart.length===0){ c.innerHTML="<h3>Keranjang kosong</h3>"; return; }
    c.innerHTML = "<h2>Keranjang Belanja</h2>" + cart.map((p,i)=>`
      <div>${p.name} - Rp ${p.price.toLocaleString()} <button onclick="checkout(${i})">Beli</button></div>`).join("");
  }
  else if(page==="wishlist"){
    if(wishlist.length===0){ c.innerHTML="<h3>Wishlist kosong</h3>"; return; }
    c.innerHTML = "<h2>Wishlist</h2>" + wishlist.map(p=>`<div>${p.name}</div>`).join("");
  }
  else if(page==="orders"){
    if(orders.length===0){ c.innerHTML="<h3>Belum ada pesanan</h3>"; return; }
    c.innerHTML = "<h2>Pesanan Saya</h2>" + orders.map(o=>`<div>${o.name} - Rp ${o.price.toLocaleString()}</div>`).join("");
  }
}
loadPage("home");

// Login modal
function openLogin(){ document.getElementById("loginModal").style.display="flex"; }
function closeLogin(){ document.getElementById("loginModal").style.display="none"; }

function doLogin(){
  let name = document.getElementById("loginName").value.trim();
  let email = document.getElementById("loginEmail").value.trim();
  let pass = document.getElementById("loginPass").value.trim();
  if(!name || !pass){ alert("Nama & Password wajib diisi!"); return; }

  let user = users.find(u=>u.name===name && u.pass===pass);
  if(!user){
    user = {name, email, pass};
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Akun baru dibuat & login berhasil!");
  } else {
    alert("Login berhasil!");
  }
  currentUser = user;
  localStorage.setItem("currentUser", JSON.stringify(user));
  document.getElementById("userBadge").innerText = user.name;
  closeLogin();
  loadPage("home");
}

// Tambah keranjang & wishlist
function addCart(id){
  let p = products.find(x=>x.id===id);
  cart.push(p);
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("badgeCart").innerText = cart.length;
  alert(p.name+" ditambahkan ke keranjang!");
}
function addWishlist(id){
  let p = products.find(x=>x.id===id);
  wishlist.push(p);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  document.getElementById("badgeWish").innerText = wishlist.length;
  alert(p.name+" ditambahkan ke wishlist!");
}

// Checkout
function checkout(i){
  let p = cart[i];
  orders.push(p);
  cart.splice(i,1);
  localStorage.setItem("orders", JSON.stringify(orders));
  localStorage.setItem("cart", JSON.stringify(cart));
  document.getElementById("badgeCart").innerText = cart.length;
  document.getElementById("badgeOrders").innerText = orders.length;
  alert("Pesanan berhasil dibuat!");
  loadPage("cart");
}
