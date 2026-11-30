const MENU = [
  { id: 1, name: "Margherita Pizza", cat: "pizza", price: 110, image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600", description: "Tomato, mozzarella and fresh basil." },
  { id: 2, name: "Pepperoni Pizza", cat: "pizza", price: 150, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600", description: "Classic pepperoni with melted cheese." },
  { id: 3, name: "Chicken Ranch Pizza", cat: "pizza", price: 165, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600", description: "Grilled chicken, ranch and golden cheese." },
  { id: 4, name: "Classic Beef Burger", cat: "burger", price: 120, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600", description: "Flame-grilled beef with fresh vegetables." },
  { id: 5, name: "Cheese Burger", cat: "burger", price: 105, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600", description: "Juicy burger with melted cheddar." },
  { id: 6, name: "Chicken Burger", cat: "burger", price: 95, image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600", description: "Crispy chicken with fresh lettuce." },
  { id: 7, name: "Cola", cat: "drinks", price: 20, image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?w=600", description: "Cold and refreshing cola." },
  { id: 8, name: "Orange Juice", cat: "drinks", price: 30, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600", description: "Fresh orange juice." },
  { id: 9, name: "Iced Coffee", cat: "drinks", price: 40, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600", description: "Chilled coffee served over ice." }
];

const CART_KEY = "cart";
let category = "all";
let query = "";

const grid = document.getElementById("menuGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
const toast = document.getElementById("toast");
const cartCount = document.getElementById("cartCount");

function readCart() {
  try {
    const items = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

function updateCartCount() {
  const count = readCart().reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  cartCount.textContent = String(count);
}

function renderMenu() {
  const filtered = MENU.filter(item =>
    (category === "all" || item.cat === category) &&
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  resultCount.textContent = filtered.length + " items";
  emptyState.hidden = filtered.length !== 0;
  grid.innerHTML = filtered.map(item => `
    <article class="card">
      <img src="${item.image}" alt="${item.name}" loading="lazy">
      <div class="card-body">
        <p class="card-category">${item.cat}</p>
        <h2>${item.name}</h2>
        <p class="card-description">${item.description}</p>
        <div class="card-footer">
          <span class="price">${item.price} EGP</span>
          <button class="btn add-button" type="button" data-id="${item.id}">Add to cart</button>
        </div>
      </div>
    </article>
  `).join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 1800);
}

function addToCart(id) {
  const product = MENU.find(item => item.id === id);
  if (!product) return;
  const cart = readCart();
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      cat: product.cat,
      price: product.price,
      image: product.image,
      quantity: 1
    });
  }
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartCount();
  showToast(product.name + " added to cart");
}

searchInput.addEventListener("input", event => {
  query = event.target.value.trim();
  renderMenu();
});

document.querySelectorAll(".chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(chip => chip.classList.remove("is-active"));
    button.classList.add("is-active");
    category = button.dataset.category;
    renderMenu();
  });
});

grid.addEventListener("click", event => {
  const button = event.target.closest(".add-button");
  if (button) addToCart(Number(button.dataset.id));
});

document.getElementById("clearBtn").addEventListener("click", () => {
  searchInput.value = "";
  query = "";
  category = "all";
  document.querySelectorAll(".chip").forEach(chip => chip.classList.toggle("is-active", chip.dataset.category === "all"));
  renderMenu();
});

updateCartCount();
renderMenu();