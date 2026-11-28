// Happy Snack Box PWA starter
// IMPORTANT: Replace the WhatsApp number and change the demo owner PIN before publishing.
const BUSINESS_WHATSAPP = "918639665095"; // Country code + number, digits only
const ADMIN_PIN = "Ma#020224"; // Change this before publishing. Demo-only browser PIN.
const products = [
  {id:"mini",name:"Mini Pack",price:129,emoji:"🍪 🍎 🍟",items:["1 chips packet","1 sweet and 1 cookie","1 seasonal fruit"]},
  {id:"regular",name:"Regular Pack",price:169,emoji:"🧃 🍫 🍪",items:["1 chips packet","1 sweet and 1 cookie","1 seasonal fruit","1 Frooti"]},
  {id:"double",name:"Double Pack",price:229,emoji:"🎁 🧃 🍪",items:["2 chips packets","2 sweets and 2 cookies","2 seasonal fruits","2 Frooti"]}
];
let cart = {};
const $ = id => document.getElementById(id);
function money(n){return "₹"+Number(n).toLocaleString("en-IN")}
function showToast(message){const t=$("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function renderProducts(){
  $("products").innerHTML = products.map(p=>`<article class="product-card"><div class="product-art">${p.emoji}</div><div class="product-info"><h3>${p.name}</h3><div class="product-price">${money(p.price)} <small>/ box</small></div><ul>${p.items.map(i=>`<li>${i}</li>`).join("")}</ul><button class="add-button" data-add="${p.id}">Add to cart</button></div></article>`).join("");
  document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.add;cart[id]=(cart[id]||0)+1;renderCart();showToast(products.find(p=>p.id===id).name+" added to cart");}));
}
function renderCart(){
  const entries=products.filter(p=>cart[p.id]>0);
  const count=entries.reduce((s,p)=>s+cart[p.id],0);
  const total=entries.reduce((s,p)=>s+p.price*cart[p.id],0);
  $("cartCount").textContent=count;$("checkoutCount").textContent=count+" item"+(count===1?"":"s");$("subtotal").textContent=money(total);
  $("cartItems").innerHTML=entries.length?entries.map(p=>`<div class="cart-row"><span class="cart-row-name">${p.name} × ${cart[p.id]}</span><div class="cart-controls"><button class="qty-btn" data-minus="${p.id}" aria-label="Remove one ${p.name}">−</button><span>${money(p.price*cart[p.id])}</span><button class="qty-btn" data-plus="${p.id}" aria-label="Add one ${p.name}">+</button></div></div>`).join(""):`<div class="empty-cart">Your cart is empty. Add a snack box to get started.</div>`;
  document.querySelectorAll("[data-minus]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.minus;cart[id]--;if(cart[id]<=0)delete cart[id];renderCart()}));
  document.querySelectorAll("[data-plus]").forEach(b=>b.addEventListener("click",()=>{const id=b.dataset.plus;cart[id]++;renderCart()}));
}
$("cartJump").addEventListener("click",()=>$("checkout").scrollIntoView({behavior:"smooth"}));
$("orderForm").addEventListener("submit",e=>{
  e.preventDefault();
  const entries=products.filter(p=>cart[p.id]>0);
  if(!entries.length){showToast("Please add a snack box first.");return;}
  const name=$("customerName").value.trim(),phone=$("customerPhone").value.trim(),address=$("customerAddress").value.trim();
  if(!name||!phone||!address){showToast("Please complete your name, mobile and address.");return;}
  if(!/^[0-9+\-\s]{10,15}$/.test(phone)){showToast("Please enter a valid mobile number.");return;}
  const total=entries.reduce((s,p)=>s+p.price*cart[p.id],0);
  const items=entries.map(p=>`${p.name} × ${cart[p.id]} = ${money(p.price*cart[p.id])}`).join("\n");
  const message=`Hello Happy Snack Box! I would like to place an order:\n${items}\nSubtotal: ${money(total)}\nName: ${name}\nMobile: ${phone}\nDelivery address: ${address}\nPayment preference: ${$("paymentMethod").value}\nPreferred delivery: ${$("deliverySlot").value}\nNotes: ${$("orderNotes").value||"None"}\nPlease confirm availability, delivery fee and final amount.`;
  if(BUSINESS_WHATSAPP.includes("X")){showToast("Owner: add your WhatsApp number in app.js before accepting orders.");return;}
  window.open("https://wa.me/"+BUSINESS_WHATSAPP+"?text="+encodeURIComponent(message),"_blank");
});
$("adminPin").addEventListener("keydown",e=>{if(e.key==="Enter")$("loginBtn").click()});
$("loginBtn").addEventListener("click",()=>{
  if($("adminPin").value===ADMIN_PIN){$("adminLogin").classList.add("hidden");$("adminContent").classList.remove("hidden");renderAdmin();}
  else showToast("Incorrect PIN");
});
function getOrders(){try{return JSON.parse(localStorage.getItem("hsb_admin_orders")||"[]")}catch{return []}}
function saveOrders(list){localStorage.setItem("hsb_admin_orders",JSON.stringify(list));renderAdmin()}
function renderAdmin(){
 const list=getOrders();
 const statuses=["New","Confirmed","Preparing","Assigned to rider","Picked up","Out for delivery","Delivered","Cancelled"];
 $("adminOrders").innerHTML=list.length?list.map(o=>`<div class="admin-order">
   <div class="admin-order-head"><span>${escapeHtml(o.customer||"Customer order")}</span><span>${escapeHtml(o.date||"")}</span></div>
   <p><b>Phone:</b> ${escapeHtml(o.phone||"Not entered")}<br><b>Address:</b> ${escapeHtml(o.address||"Not entered")}<br><b>Order:</b> ${escapeHtml(o.details||"")}<br><b>Order amount:</b> ${money(o.amount||0)} &nbsp; <b>Delivery:</b> ${money(o.deliveryFee||0)}</p>
   <p><b>Delivery method:</b> ${escapeHtml(o.deliveryType||"Not assigned")}<br><b>Rider/service:</b> ${escapeHtml(o.riderName||"Not assigned")}<br><b>Rider contact:</b> ${escapeHtml(o.riderPhone||"Not entered")}</p>
   <label>Update delivery status<select data-status="${o.id}">${statuses.map(s=>`<option ${o.status===s?"selected":""}>${s}</option>`).join("")}</select></label>
   <button class="qty-btn" data-delete="${o.id}" style="width:auto;padding:0 10px;margin-top:8px">Delete record</button>
 </div>`).join(""):`<p class="small-muted">No orders recorded yet. Add an order after receiving it on WhatsApp.</p>`;
 document.querySelectorAll("[data-status]").forEach(s=>s.addEventListener("change",()=>{const list=getOrders();const o=list.find(x=>x.id===s.dataset.status);if(o){o.status=s.value;localStorage.setItem("hsb_admin_orders",JSON.stringify(list));showToast("Delivery status updated")}}));
 document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>saveOrders(getOrders().filter(o=>o.id!==b.dataset.delete))));
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("addOrderBtn").addEventListener("click",()=>$("manualOrderForm").classList.toggle("hidden"));
$("saveManualBtn").addEventListener("click",()=>{
 const customer=$("manualCustomer").value.trim(),phone=$("manualPhone").value.trim(),address=$("manualAddress").value.trim(),details=$("manualDetails").value.trim();
 if(!customer||!phone||!address||!details){showToast("Enter customer name, phone, address and order details.");return;}
 const list=getOrders();
 list.unshift({
   id:String(Date.now()),customer,phone,address,details,
   amount:Number($("manualAmount").value||0),
   deliveryFee:Number($("manualDeliveryFee").value||0),
   deliveryType:$("manualDeliveryType").value,
   riderName:$("manualRiderName").value.trim(),
   riderPhone:$("manualRiderPhone").value.trim(),
   date:new Date().toLocaleString("en-IN"),
   status:$("manualStatus").value
 });
 ["manualCustomer","manualPhone","manualAddress","manualDetails","manualAmount","manualDeliveryFee","manualRiderName","manualRiderPhone"].forEach(id=>$(id).value="");
 $("manualDeliveryType").value="Own delivery person";$("manualStatus").value="New";
 $("manualOrderForm").classList.add("hidden");saveOrders(list);showToast("Order and delivery record saved on this device");
});
renderProducts();renderCart();
if("serviceWorker" in navigator && location.protocol!=="file:"){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
let deferredPrompt;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").classList.remove("hidden")});
$("installBtn").addEventListener("click",async()=>{if(!deferredPrompt){showToast("Use your browser menu and choose Add to Home screen.");return;}deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").classList.add("hidden")});
