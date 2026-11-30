function updateCartCount() {
  const cartCount = document.getElementById("cartCount");
  if (!cartCount) return;

  try {
    const items = JSON.parse(localStorage.getItem("cart") || "[]");
    const count = Array.isArray(items)
      ? items.reduce((total, item) => total + (Number(item.quantity) || 0), 0)
      : 0;
    cartCount.textContent = String(count);
    cartCount.setAttribute("aria-label", count + " items in cart");
  } catch (error) {
    cartCount.textContent = "0";
    console.error("Could not read cart.", error);
  }
}

document.addEventListener("DOMContentLoaded", updateCartCount);