const CART_STORAGE_KEY = "cartItems";

// Cart items data
const DefaultCartItems = [
  {
    id: 1,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
    name: "Classic Beef Burger",
    basePrice: 120.0,
    quantity: 2,
    size: "Large",
    addons: [
      {
        AddonId: 101,
        name: "Extra Cheddar Cheese",
        price: 15.0,
        quantity: 1,
      },
      {
        AddonId: 102,
        name: "Smoked Beef Bacon",
        price: 25.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 2,
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&q=80",
    name: "Margherita Pizza",
    basePrice: 110.0,
    quantity: 1,
    size: "Medium",
    addons: [
      {
        AddonId: 103,
        name: "Stuffed Crust",
        price: 30.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 3,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    name: "Chicken Ranch Pizza",
    basePrice: 165.0,
    quantity: 1,
    size: "Large",
    addons: [
      {
        AddonId: 104,
        name: "Jalapeno Slices",
        price: 10.0,
        quantity: 2,
      },
      {
        AddonId: 105,
        name: "Extra Ranch Drizzle",
        price: 12.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 4,
    image:
      "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80",
    name: "Crispy Chicken Sandwich",
    basePrice: 95.0,
    quantity: 3,
    size: "Regular",
    addons: [],
  },
  {
    id: 5,
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=400&q=80",
    name: "Chicken Fettuccine Alfredo",
    basePrice: 140.0,
    quantity: 1,
    size: "Medium",
    addons: [
      {
        AddonId: 106,
        name: "Grilled Mushrooms",
        price: 18.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 6,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80",
    name: "Loaded Cheese Fries",
    basePrice: 55.0,
    quantity: 2,
    size: "Large",
    addons: [
      {
        AddonId: 107,
        name: "Crispy Onions",
        price: 8.0,
        quantity: 1,
      },
      {
        AddonId: 108,
        name: "BBQ Sauce",
        price: 10.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 7,
    image:
      "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=400&q=80",
    name: "Chicken Caesar Salad",
    basePrice: 85.0,
    quantity: 1,
    size: "Regular",
    addons: [
      {
        AddonId: 109,
        name: "Extra Parmesan",
        price: 15.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 8,
    image:
      "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&q=80",
    name: "BBQ Chicken Wings",
    basePrice: 90.0,
    quantity: 2,
    size: "12 Pcs",
    addons: [],
  },
  {
    id: 9,
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=400&q=80",
    name: "Chocolate Lava Cake",
    basePrice: 65.0,
    quantity: 2,
    size: "Regular",
    addons: [
      {
        AddonId: 110,
        name: "Vanilla Ice Cream Scoop",
        price: 20.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 10,
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=400&q=80",
    name: "Fresh Strawberry Mojito",
    basePrice: 45.0,
    quantity: 1,
    size: "Large",
    addons: [],
  },
];

function loadCartItems() {
  const storedCartItems = localStorage.getItem(CART_STORAGE_KEY);
  if (storedCartItems === null) return [...DefaultCartItems];

  try {
    return JSON.parse(storedCartItems);
  } catch {
    return [];
  }
}

function saveCartItems() {
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(CartItems));
}

const CartItems = loadCartItems();

// Cached DOM elements
const cartItemsList = document.getElementById("cart-items-list");
const totalItemsElement = document.getElementById("total-items");
const totalPriceElement = document.getElementById("total-price");
const summaryItemsDropdown = document.getElementById("summary-items-dropdown");
const summaryItemsToggle = document.getElementById("summary-items-toggle");
const checkoutButton = document.getElementById("checkout-button");

// Calculation and rendering functions

// Calculates the total price for one cart item.
function calculateItemTotal(item) {
  return (
    item.basePrice * item.quantity +
    item.addons.reduce((sum, addon) => sum + addon.price * addon.quantity, 0)
  );
}

// Creates the addon list markup for a cart item.
function createAddonsMarkup(addons) {
  if (addons.length === 0) return "";

  return `
    <ul class="addons-list">
      ${addons
        .map(
          (addon) =>
            `<li>${addon.name} - $${addon.price.toFixed(
              2,
            )} x ${addon.quantity}</li>`,
        )
        .join("")}
    </ul>
  `;
}

// Creates one item row for the cart summary dropdown.
function createSummaryItem(item) {
  const summaryItem = document.createElement("li");
  summaryItem.innerHTML = `
    <span>${item.name} (${item.quantity})</span>
    <span>$${item.basePrice.toFixed(2)}</span>
  `;
  return summaryItem;
}

// Creates one visible cart item row.
function createCartItem(item, itemTotalPrice) {
  const listItem = document.createElement("li");
  listItem.className = "cart-item";

  listItem.innerHTML = `
    <img src="${item.image}" alt="${item.name}" class="cart-item-image" />
    <div class="cart-item-details">
      <h3>${item.name}</h3>
      <p class="item-secondary">Size: ${item.size}</p>
      <p class="item-secondary">Base Price: $${item.basePrice.toFixed(2)}</p>
      ${createAddonsMarkup(item.addons)}
      <p class="item-total">Total Price: $${itemTotalPrice.toFixed(2)}</p>
    </div>
    <div class="cart-item-actions">
      <button
        class="remove-item-button"
        data-id="${item.id}"
        type="button"
        aria-label="Remove ${item.name}"
      >Remove</button>
      <div class="quantity-controls">
        <button class="minus-item-button" data-id="${item.id}" type="button">-</button>
        <input
          type="number"
          class="quantity-input"
          data-id="${item.id}"
          value="${item.quantity}"
          min="1"
          aria-label="Quantity for ${item.name}"
        />
        <button class="plus-item-button" data-id="${item.id}" type="button">+</button>
      </div>
    </div>
  `;

  return listItem;
}

// Renders the message shown when the cart is empty.
function renderEmptyCartMessage() {
  const emptyMessage = document.createElement("li");
  emptyMessage.className = "empty-cart-message";
  emptyMessage.textContent = "Your cart is empty.";
  cartItemsList.appendChild(emptyMessage);
}

// Clears and rebuilds the cart and summary.
function render() {
  cartItemsList.innerHTML = "";
  summaryItemsDropdown.innerHTML = "";

  let totalItems = 0;
  let totalPrice = 0;

  if (CartItems.length === 0) {
    renderEmptyCartMessage();
  }

  CartItems.forEach((item) => {
    const itemTotalPrice = calculateItemTotal(item);

    totalItems += item.quantity;
    totalPrice += itemTotalPrice;

    summaryItemsDropdown.appendChild(createSummaryItem(item));
    cartItemsList.appendChild(createCartItem(item, itemTotalPrice));
  });

  totalItemsElement.textContent = totalItems;
  totalPriceElement.textContent = totalPrice.toFixed(2);
}

// Event handler functions

// Finds the cart item index for an element with a data-id value.
function findItemIndexFromTarget(target) {
  const itemId = target.closest("[data-id]");
  if (!itemId) return -1;

  const id = Number(itemId.dataset.id);
  return CartItems.findIndex((item) => item.id === id);
}

// Handles quantity and removal button clicks.
function handleCartClick(event) {
  const target = event.target;
  const itemIndex = findItemIndexFromTarget(target);
  if (itemIndex === -1) return;

  if (target.classList.contains("plus-item-button")) {
    CartItems[itemIndex].quantity += 1;
    saveCartItems();
    render();
  } else if (target.classList.contains("minus-item-button")) {
    CartItems[itemIndex].quantity = Math.max(
      1,
      CartItems[itemIndex].quantity - 1,
    );
    saveCartItems();
    render();
  } else if (target.classList.contains("remove-item-button")) {
    CartItems.splice(itemIndex, 1);
    saveCartItems();
    render();
  }
}

// Handles direct quantity input changes.
function handleQuantityChange(event) {
  const target = event.target;

  if (!target.classList.contains("quantity-input")) return;

  const itemIndex = findItemIndexFromTarget(target);
  if (itemIndex === -1) return;

  const quantity = parseInt(target.value, 10);
  if (!isNaN(quantity) && quantity >= 1) {
    CartItems[itemIndex].quantity = quantity;
    saveCartItems();
    render();
  } else {
    target.value = CartItems[itemIndex].quantity;
  }
}

// Toggles the item reminder list in the order summary.
function toggleSummaryItems() {
  const isExpanded =
    summaryItemsToggle.getAttribute("aria-expanded") === "true";
  summaryItemsToggle.setAttribute(
    "aria-expanded",
    isExpanded ? "false" : "true",
  );
  summaryItemsDropdown.hidden = isExpanded;
}

// Event listeners
document.addEventListener("DOMContentLoaded", render);
cartItemsList.addEventListener("click", handleCartClick);
cartItemsList.addEventListener("change", handleQuantityChange);
summaryItemsToggle.addEventListener("click", toggleSummaryItems);

checkoutButton.addEventListener("click", () => {
  // TODO: Implement checkout action
});
