let cart = JSON.parse(localStorage.getItem("cart") || "[]");
function save() { localStorage.setItem("cart", JSON.stringify(cart)); }
function showCount() {
  let c = document.getElementById("count");
  if (c) c.innerText = cart.length;
}
function registerUser() {
  let u = document.getElementById("ruser").value.trim();
  let p = document.getElementById("rpass").value.trim();
  if (!u || !p) return alert("All fields required!");
  if (p.length < 4) return alert("Password min 4 chars!");
  localStorage.setItem("user", u);
  localStorage.setItem("pass", p);
  alert("Registered!"); location.href = "index.html";
}
function loginUser() {
  let u = document.getElementById("luser").value.trim();
  let p = document.getElementById("lpass").value.trim();
  if (!u || !p) return alert("Enter username & password!");
  if (u === localStorage.getItem("user") && p === localStorage.getItem("pass")) {
    alert("Login Successful!"); location.href = "catalog.html";
  } else alert("Invalid Login!");
}
const products = [
  { name: "Shoes",   price: 999,  img: "https://images.pexels.com/photos/27256452/pexels-photo-27256452.jpeg" },
  { name: "Bag",     price: 499,  img: "https://images.pexels.com/photos/36367488/pexels-photo-36367488.jpeg" },
  { name: "Watch",   price: 1299, img: "https://images.pexels.com/photos/30508184/pexels-photo-30508184.jpeg" },
  { name: "T-Shirt", price: 299,  img: "https://images.pexels.com/photos/4065141/pexels-photo-4065141.jpeg" }
];
function loadCatalog() {
  showCount();
  document.getElementById("items").innerHTML = products.map((p, i) => `
    <div class="col-md-3 mb-3">
      <div class="card p-2 text-center">
        <img src="${p.img}" class="img-fluid mb-2" style="height:150px;object-fit:cover">
        <h6>${p.name}</h6><p>Rs.${p.price}</p>
        <button class="btn btn-primary btn-sm" onclick="addToCart(${i})">Add</button>
      </div>
    </div>`).join('');
}
function addToCart(i) {
  cart.push(products[i]); save(); showCount(); alert("Added to cart!");
}
function loadCart() {
  showCount();
  document.getElementById("cartItems").innerHTML = cart.length
    ? cart.map((c, i) => `
        <div class="d-flex justify-content-between border p-2 mb-2">
          <span>${c.name}</span><span>Rs.${c.price}</span>
          <button class="btn btn-danger btn-sm" onclick="removeItem(${i})">X</button>
        </div>`).join('')
    : "<p class='text-center text-muted'>Cart is empty</p>";
}
function removeItem(i) { cart.splice(i, 1); save(); loadCart(); }
function checkout() {
  if (!cart.length) return alert("Cart is empty!");
  alert("Checked out " + cart.length + " items!");
  cart = []; save(); loadCart();
}