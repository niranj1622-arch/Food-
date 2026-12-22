const foods = [
  { id: 1, name: "Burger", price: 120, emoji: "🍔" },
  { id: 2, name: "Pizza", price: 250, emoji: "🍕" },
  { id: 3, name: "Biryani", price: 180, emoji: "🍛" },
  { id: 4, name: "Dosa", price: 70, emoji: "🥞" },
  { id: 5, name: "Noodles", price: 130, emoji: "🍜" },
  { id: 6, name: "Ice Cream", price: 60, emoji: "🍨" }
];

let cart = {}; // { foodId: quantity }
let orders = JSON.parse(localStorage.getItem("orders") || "[]");

const $ = (id) => document.getElementById(id);

function showMenu(text = "") {
  const list = foods.filter((f) => f.name.toLowerCase().includes(text.toLowerCase()));
  $("menu").innerHTML = list.map((f) => `
    <div class="card">
      <div class="emoji">${f.emoji}</div>
      <h4>${f.name}</h4>
      <p>₹${f.price}</p>
      <button class="btn" onclick="changeQty(${f.id}, 1)">Add to Cart</button>
    </div>`).join("") || "<p>No food found.</p>";
}

function changeQty(id, amount) {
  cart[id] = (cart[id] || 0) + amount;
  if (cart[id] <= 0) delete cart[id];
  showCart();
}

function cartTotal() {
  return Object.entries(cart).reduce(
    (sum, [id, qty]) => sum + foods.find((f) => f.id == id).price * qty, 0);
}

function showCart() {
  $("cart").innerHTML = Object.entries(cart).map(([id, qty]) => {
    const f = foods.find((x) => x.id == id);
    return `
      <div class="row">
        <span>${f.emoji} ${f.name}</span>
        <span>
          <button onclick="changeQty(${f.id}, -1)">-</button>
          ${qty}
          <button onclick="changeQty(${f.id}, 1)">+</button>
        </span>
      </div>`;
  }).join("") || "<p>Cart is empty.</p>";
  $("total").textContent = cartTotal();
}

function showOrders() {
  $("orders").innerHTML = orders.map((o) => `
    <div class="row"><span>${o.date}</span><strong>₹${o.total}</strong></div>`
  ).join("") || "<p>No orders yet.</p>";
}

$("orderBtn").addEventListener("click", () => {
  if (cartTotal() === 0) return alert("Your cart is empty!");
  orders.unshift({ date: new Date().toLocaleString(), total: cartTotal() });
  localStorage.setItem("orders", JSON.stringify(orders));
  cart = {};
  showCart();
  showOrders();
  alert("Order placed successfully! 🎉");
});

$("search").addEventListener("input", (e) => showMenu(e.target.value));

showMenu();
showCart();
showOrders();
