// ==========================
// Smart Panjabi Shop - App
// GitHub Pages friendly version (Drive thumbnail links)
// ==========================

// Store info (your data)
const STORE = {
  name: "Smart Panjabi Shop",
  whatsappNumber: "8801618723415", // 01618723415 -> 8801618723415
  addressLine: "Piprul-Jamtoil, Patul, Natore",
  district: "Natore",
  subtitle: "স্টাইলিশ পাঞ্জাবি • WhatsApp অর্ডার"
};

// Helper: drive thumbnail (works better on GitHub Pages)
function driveThumb(fileId, size = 1200) {
  return `https://drive.google.com/thumbnail?id=${fileId}&sz=w${size}`;
}

// Products (your images + prices)
const PRODUCTS = [
  {
    id: 1,
    name: "Panjabi - 1 (Maroon)",
    price: 1500,
    category: "Premium",
    color: "Maroon",
    sizes: ["M", "L", "XL", "XXL"],
    sku: "SP-001",
    img: driveThumb("1kD361te-2cdqnimUzXH50FMnn6hMYuhr"),
    desc: "স্টাইলিশ এমব্রয়ডারি ডিজাইন।"
  },
  {
    id: 2,
    name: "Panjabi - 2 (Grey)",
    price: 1200,
    category: "Regular",
    color: "Grey",
    sizes: ["M", "L", "XL", "XXL"],
    sku: "SP-002",
    img: driveThumb("12lAze1mAB3UdDsVDFW0bGDyN3p33DatT"),
    desc: "আরামদায়ক ও ফ্যাশনেবল ডিজাইন।"
  },
  {
    id: 3,
    name: "Panjabi - 3 (Black Premium)",
    price: 4000,
    category: "Premium",
    color: "Black",
    sizes: ["M", "L", "XL", "XXL"],
    sku: "SP-003",
    img: driveThumb("1boH6RiZk6ab6IgflDNCIIwDNnLuUCag2"),
    desc: "প্রিমিয়াম কোয়ালিটি কালেকশন (স্পেশাল)।"
  },
  {
    id: 4,
    name: "Panjabi - 4 (Blue Classic)",
    price: 2200,
    category: "Premium",
    color: "Blue",
    sizes: ["M", "L", "XL", "XXL"],
    sku: "SP-004",
    img: driveThumb("1ON-3A33M0R1b53evC5NizNmMeupGLgki"),
    desc: "ক্লাসিক ডিজাইন ও সুন্দর ফিট।"
  },
  {
    id: 5,
    name: "Panjabi - 5 (Budget)",
    price: 700,
    category: "Budget",
    color: "Blue",
    sizes: ["M", "L", "XL", "XXL"],
    sku: "SP-005",
    img: driveThumb("1K-80CHRpBezUi0E6rcrfbEy8TEcS5LDz"),
    desc: "ডেইলি ইউজের জন্য বাজেট ফ্রেন্ডলি।"
  }
];

// ====== Helpers ======
function money(n){
  return "৳" + (n || 0).toLocaleString("bn-BD");
}

// ====== Elements ======
const grid = document.getElementById("grid");
const search = document.getElementById("search");
const category = document.getElementById("category");
const resultInfo = document.getElementById("resultInfo");
const stockCount = document.getElementById("stockCount");
const year = document.getElementById("year");
const debug = document.getElementById("debug");

// Store UI
document.getElementById("storeName").textContent = STORE.name;
document.getElementById("storeFooterName").textContent = STORE.name;
document.getElementById("storeSubtitle").textContent = STORE.subtitle;
document.getElementById("storeAddressLine").textContent = "📍 " + STORE.addressLine;
document.getElementById("storeDistrict").textContent = STORE.district;

// Stock
stockCount.textContent = PRODUCTS.length + "+";
year.textContent = new Date().getFullYear();

// ====== Cart (localStorage) ======
const CART_KEY = "smart_panjabi_cart_v2";
const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || "{}");
const setCart = (cart) => localStorage.setItem(CART_KEY, JSON.stringify(cart));

function getCartCount(){
  const cart = getCart();
  return Object.values(cart).reduce((a,b)=>a+b,0);
}

function calcTotal(){
  const cart = getCart();
  let total = 0;
  for(const [pid, qty] of Object.entries(cart)){
    const p = PRODUCTS.find(x => x.id === Number(pid));
    if(p) total += p.price * qty;
  }
  return total;
}

function addToCart(pid){
  const cart = getCart();
  cart[pid] = (cart[pid] || 0) + 1;
  setCart(cart);
  renderCart();
  updateCartBadge();
}

function changeQty(pid, delta){
  const cart = getCart();
  cart[pid] = (cart[pid] || 0) + delta;
  if(cart[pid] <= 0) delete cart[pid];
  setCart(cart);
  renderCart();
  updateCartBadge();
}

function removeItem(pid){
  const cart = getCart();
  delete cart[pid];
  setCart(cart);
  renderCart();
  updateCartBadge();
}

// ====== Render products ======
function filteredProducts(){
  const q = (search.value || "").trim().toLowerCase();
  const cat = category.value;

  return PRODUCTS.filter(p => {
    const okCat = (cat === "all") || (p.category === cat);
    const okQ =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.color.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q);
    return okCat && okQ;
  });
}

function renderProducts(){
  const list = filteredProducts();
  resultInfo.textContent = `দেখাচ্ছে: ${list.length} টি প্রোডাক্ট • মোট: ${PRODUCTS.length}+`;

  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="thumb">
        <img src="${p.img}" alt="${p.name}" loading="lazy"
             onerror="this.style.opacity=.2; this.alt='Image not available';">
        <span class="thumbTag">${p.category}</span>
      </div>

      <div class="content">
        <div class="titleRow">
          <div class="name">${p.name}</div>
          <div class="price">${money(p.price)}</div>
        </div>

        <div class="meta">
          <span>রং: ${p.color}</span><span class="dot">•</span>
          <span>সাইজ: ${p.sizes.join(", ")}</span>
        </div>

        <div class="ctaRow">
          <button class="btn sm" data-view="${p.id}" type="button">👁️ বিস্তারিত</button>
          <button class="btn sm buy" data-add="${p.id}" type="button">➕ কার্ট</button>
        </div>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll("[data-view]").forEach(btn => {
    btn.addEventListener("click", () => openProduct(Number(btn.dataset.view)));
  });
  grid.querySelectorAll("[data-add]").forEach(btn => {
    btn.addEventListener("click", () => addToCart(Number(btn.dataset.add)));
  });
}

// ====== Modal ======
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
const mClose2 = document.getElementById("mClose2");
const mImg = document.getElementById("mImg");
const mName = document.getElementById("mName");
const mTag = document.getElementById("mTag");
const mColor = document.getElementById("mColor");
const mSize = document.getElementById("mSize");
const mDesc = document.getElementById("mDesc");
const mPrice = document.getElementById("mPrice");
const mSku = document.getElementById("mSku");
const mAdd = document.getElementById("mAdd");

let currentModalId = null;

function openProduct(pid){
  const p = PRODUCTS.find(x => x.id === pid);
  if(!p) return;

  currentModalId = pid;
  mImg.src = p.img;
  mImg.alt = p.name;
  mName.textContent = p.name;
  mTag.textContent = p.category;
  mColor.textContent = "রং: " + p.color;
  mSize.textContent = "সাইজ: " + p.sizes.join(", ");
  mDesc.textContent = p.desc;
  mPrice.textContent = money(p.price);
  mSku.textContent = p.sku;

  modal.classList.add("show");
  modal.setAttribute("aria-hidden","false");
}

function closeProduct(){
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden","true");
  currentModalId = null;
}

closeModal.addEventListener("click", closeProduct);
mClose2.addEventListener("click", closeProduct);
modal.addEventListener("click", (e)=>{ if(e.target === modal) closeProduct(); });

mAdd.addEventListener("click", ()=>{
  if(currentModalId) addToCart(currentModalId);
  closeProduct();
});

// ====== Cart Drawer ======
const drawer = document.getElementById("drawer");
const openCart = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const whatsappOrder = document.getElementById("whatsappOrder");

function openDrawer(){
  drawer.classList.add("show");
  drawer.setAttribute("aria-hidden","false");
}
function closeDrawer(){
  drawer.classList.remove("show");
  drawer.setAttribute("aria-hidden","true");
}

openCart.addEventListener("click", openDrawer);
closeCartBtn.addEventListener("click", closeDrawer);
drawer.addEventListener("click", (e)=>{ if(e.target === drawer) closeDrawer(); });

function updateCartBadge(){
  cartCount.textContent = getCartCount();
}

function renderCart(){
  const cart = getCart();
  const entries = Object.entries(cart);

  if(entries.length === 0){
    cartItems.innerHTML = `<div class="muted">কার্ট খালি। প্রোডাক্ট যোগ করুন 🙂</div>`;
    cartTotal.textContent = money(0);
    return;
  }

  cartItems.innerHTML = entries.map(([pid, qty]) => {
    const p = PRODUCTS.find(x => x.id === Number(pid));
    if(!p) return "";
    return `
      <div class="item">
        <div class="mini">
          <img src="${p.img}" alt="${p.name}" loading="lazy"
               onerror="this.style.opacity=.2;">
        </div>
        <div class="itemInfo">
          <b>${p.name}</b>
          <div class="muted" style="font-size:12px;">${p.category} • রং: ${p.color}</div>
          <div class="muted" style="font-size:12px; margin-top:6px;">
            দাম: ${money(p.price)} × ${qty} = <b>${money(p.price*qty)}</b>
          </div>

          <div class="qtyRow">
            <button class="qtyBtn" data-dec="${p.id}" type="button">−</button>
            <div class="qtyNum">${qty}</div>
            <button class="qtyBtn" data-inc="${p.id}" type="button">+</button>
            <button class="btn sm danger" style="margin-left:auto" data-rm="${p.id}" type="button">🗑️ Remove</button>
          </div>
        </div>
      </div>
    `;
  }).join("");

  cartTotal.textContent = money(calcTotal());

  cartItems.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", ()=>changeQty(Number(b.dataset.dec), -1)));
  cartItems.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", ()=>changeQty(Number(b.dataset.inc), 1)));
  cartItems.querySelectorAll("[data-rm]").forEach(b => b.addEventListener("click", ()=>removeItem(Number(b.dataset.rm))));
}

// ====== WhatsApp Order ======
whatsappOrder.addEventListener("click", ()=>{
  const cart = getCart();
  const entries = Object.entries(cart);
  if(entries.length === 0){
    alert("কার্ট খালি। আগে কিছু প্রোডাক্ট যোগ করুন।");
    return;
  }

  let msg = `🛍️ *${STORE.name}* থেকে অর্ডার করতে চাই\n\n`;
  msg += `📍 ঠিকানা: ${STORE.addressLine}\n\n`;
  msg += `*অর্ডার লিস্ট:*\n`;

  for(const [pid, qty] of entries){
    const p = PRODUCTS.find(x => x.id === Number(pid));
    if(!p) continue;
    msg += `• ${p.name} — ${money(p.price)} × ${qty} = ${money(p.price*qty)}\n`;
  }

  msg += `\n*মোট:* ${money(calcTotal())}\n`;
  msg += `\n👉 আমার নাম: ______\n👉 মোবাইল: ______\n👉 ডেলিভারি ঠিকানা: ______\n`;

  const phone = (STORE.whatsappNumber || "").replace(/\D/g,'');
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  window.open(url, "_blank");
});

// ====== Init ======
search.addEventListener("input", renderProducts);
category.addEventListener("change", renderProducts);

function init(){
  renderProducts();
  renderCart();
  updateCartBadge();

  // small debug info (helps detect missing css/js on github pages)
  debug.textContent = `Loaded: ${new Date().toLocaleString()} • Products: ${PRODUCTS.length} • Cart items: ${getCartCount()}`;
}
init();