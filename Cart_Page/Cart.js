const CART_STORAGE_KEY = "cart";
let cartItems = loadCartItems();

const cartItemsList = document.getElementById("cart-items-list");
const totalItemsElement = document.getElementById("total-items");
const totalPriceElement = document.getElementById("total-price");
const summaryItemsDropdown = document.getElementById("summary-items-dropdown");
const summaryItemsToggle = document.getElementById("summary-items-toggle");
const checkoutButton = document.getElementById("checkout-button");

function loadCartItems() {
  try {
    const items = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || "[]");
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

function saveCartItems() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
}

function calculateItemTotal(item) {
  return Number(item.price) * Number(item.quantity);
}

function createCartItem(item) {
  const row = document.createElement("li");
  row.className = "cart-item";
  row.innerHTML = `
    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
    <div class="cart-item-details">
      <h3>${item.name}</h3>
      <p class="item-secondary">${item.cat || "Menu item"}</p>
      <p class="item-secondary">Price: ${Number(item.price).toFixed(2)} EGP</p>
      <p class="item-total">Total: ${calculateItemTotal(item).toFixed(2)} EGP</p>
    </div>
    <div class="cart-item-actions">
      <button class="remove-item-button" data-id="${item.id}" type="button">Remove</button>
      <div class="quantity-controls">
        <button class="minus-item-button" data-id="${item.id}" type="button" aria-label="Decrease quantity">-</button>
        <input class="quantity-input" data-id="${item.id}" type="number" min="1" value="${item.quantity}" aria-label="Quantity">
        <button class="plus-item-button" data-id="${item.id}" type="button" aria-label="Increase quantity">+</button>
      </div>
    </div>`;
  return row;
}

function render() {
  cartItemsList.innerHTML = "";
  summaryItemsDropdown.innerHTML = "";
  let totalItems = 0;
  let totalPrice = 0;

  if (cartItems.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-cart-message";
    empty.textContent = "Your cart is empty. Go to the menu to add something delicious.";
    cartItemsList.appendChild(empty);
  }

  cartItems.forEach(item => {
    item.quantity = Math.max(1, Number(item.quantity) || 1);
    totalItems += item.quantity;
    totalPrice += calculateItemTotal(item);
    cartItemsList.appendChild(createCartItem(item));

    const summaryRow = document.createElement("li");
    summaryRow.innerHTML = `<span>${item.name} (×${item.quantity})</span><span>${calculateItemTotal(item).toFixed(2)} EGP</span>`;
    summaryItemsDropdown.appendChild(summaryRow);
  });

  totalItemsElement.textContent = String(totalItems);
  totalPriceElement.textContent = totalPrice.toFixed(2);
  checkoutButton.disabled = cartItems.length === 0;
}

function updateItem(id, action, value) {
  const item = cartItems.find(product => product.id === id);
  if (!item) return;
  if (action === "remove") {
    cartItems = cartItems.filter(product => product.id !== id);
  } else if (action === "set") {
    item.quantity = Math.max(1, Number(value) || 1);
  } else {
    item.quantity = Math.max(1, item.quantity + action);
  }
  saveCartItems();
  render();
}

cartItemsList.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (!button) return;
  const id = Number(button.dataset.id);
  if (button.classList.contains("plus-item-button")) updateItem(id, 1);
  if (button.classList.contains("minus-item-button")) updateItem(id, -1);
  if (button.classList.contains("remove-item-button")) updateItem(id, "remove");
});

cartItemsList.addEventListener("change", event => {
  if (!event.target.classList.contains("quantity-input")) return;
  updateItem(Number(event.target.dataset.id), "set", event.target.value);
});

summaryItemsToggle.addEventListener("click", () => {
  const expanded = summaryItemsToggle.getAttribute("aria-expanded") === "true";
  summaryItemsToggle.setAttribute("aria-expanded", String(!expanded));
  summaryItemsDropdown.hidden = expanded;
});

checkoutButton.addEventListener("click", () => {
  if (cartItems.length === 0) return;
  alert("Your order is ready. Online payment and order submission are not connected yet.");
});

render();