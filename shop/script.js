// --- COMMON SCRIPT FOR ALL PAGES ---

// Update cart count in navbar
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let count = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartLink = document.querySelector("nav a[href*='cart']");
  if (cartLink) {
    cartLink.textContent = `Cart (${count})`;
  }
}

// Add to Cart
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("add-to-cart")) {
    e.preventDefault();

    const name = e.target.dataset.name;
    const price = parseInt(e.target.dataset.price);
    const img = e.target.dataset.img;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // check if product already exists
    let existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ name, price, img, qty: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
    alert(`${name} added to cart!`);
  }
});

// Run on page load
updateCartCount();
