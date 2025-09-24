// --- CART PAGE JS ---
const cartContainer = document.querySelector(".cart-container");
const cartTotalEl = document.getElementById("cart-total");

function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = "<p>Your cart is empty.</p>";
    cartTotalEl.textContent = "Total: ₹0";
    return;
  }

  let total = 0;
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    cartContainer.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" width="80">
        <div>
          <h3>${item.name}</h3>
          <p>₹${item.price.toLocaleString()} x ${item.qty}</p>
        </div>
        <button onclick="removeItem(${index})">❎</button>
      </div>
    `;
  });

  cartTotalEl.textContent = `Total: ₹${total.toLocaleString()}`;
}

function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
  updateCartCount();
}

// Optional: update navbar cart count
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = cart.reduce((sum, item) => sum + item.qty, 0);
  // you can show it in navbar if you want
  console.log("Cart Count:", count);
}

// Initialize
loadCart();
