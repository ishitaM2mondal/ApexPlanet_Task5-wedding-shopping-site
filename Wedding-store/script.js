// --- GLOBAL JS (navbar, user, cart count) ---

// Update the cart count in navbar
function updateCartCount() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const count = cart.reduce((sum, item) => sum + item.qty, 0);

  // Find the Cart link in the navbar
  const cartLink = document.querySelector("nav a[href*='cart']");
  if (cartLink) {
    // Keep the original text "Cart" and append count if > 0
    cartLink.textContent = count > 0 ? `Cart (${count})` : "Cart";
  }
}



// Smooth scroll for buttons (optional fallback)
function smoothScrollButtons() {
  const btns = document.querySelectorAll(".btn-shop");
  btns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const targetId = btn.getAttribute("data-target") || "categories";
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

// Run on page load
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  checkLogin();
  smoothScrollButtons();
});
