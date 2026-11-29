const orderButton = document.getElementById("orderButton");

orderButton.addEventListener("click", () => {
  window.location.href = "Menu_page/Menu.html";
});

function updateCartCount() {
  const cartCount = document.getElementById("cartCount");

  try {
    const cartItems = JSON.parse(localStorage.getItem("cartItems") || "[]");
    const itemCount = Array.isArray(cartItems)
      ? cartItems.reduce(
          (total, item) =>
            total +
            (Number.isFinite(item.quantity) && item.quantity > 0
              ? item.quantity
              : 0),
          0,
        )
      : 0;

    cartCount.textContent = String(itemCount);
    cartCount.setAttribute(
      "aria-label",
      `${itemCount} ${itemCount === 1 ? "item" : "items"} in cart`,
    );
  } catch (error) {
    console.error("Could not read cart items from local storage.", error);
  }
}

document.addEventListener("DOMContentLoaded", updateCartCount);
