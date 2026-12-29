const menuItems = [
  {
    id: 1,
    name: "Honey Cinnamon Latte",
    category: "coffee",
    price: 180,
    description: "Espresso, steamed milk, local honey and cinnamon.",
    image: "https://images.unsplash.com/photo-1534687941688-651ccaafbff8?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 2,
    name: "Juniper Cold Brew",
    category: "coffee",
    price: 120,
    description: "Slow-steeped coffee with vanilla cream and orange.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 3,
    name: "Garden Matcha",
    category: "tea",
    price: 150,
    description: "Ceremonial matcha, oat milk and wildflower honey.",
    image: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 4,
    name: "Sourdough Avocado",
    category: "breakfast",
    price: 90,
    description: "Crushed avocado, herbs, chili oil and a poached egg.",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 5,
    name: "Forest Berry Pancakes",
    category: "breakfast",
    price: 100,
    description: "Fluffy pancakes, berry compote and maple mascarpone.",
    image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 6,
    name: "Cardamom Morning Bun",
    category: "bakes",
    price: 110,
    description: "Buttery laminated pastry with cardamom sugar.",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 7,
    name: "Espresso Tonic",
    category: "coffee",
    price: 130,
    description: "Double espresso, tonic, rosemary and fresh citrus.",
    image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 8,
    name: "Elderflower Iced Tea",
    category: "tea",
    price: 99,
    description: "White tea, elderflower, cucumber and mint.",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85"
  },
  {
    id: 9,
    name: "Almond Croissant",
    category: "bakes",
    price: 125,
    description: "Twice-baked croissant with almond cream and flakes.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=700&q=85"
  }
];

const menuGrid = document.getElementById("menu-grid");
const searchInput = document.getElementById("menu-search");
const filterButtons = document.querySelectorAll(".filter");
const noResults = document.getElementById("no-results");
const cartDrawer = document.querySelector(".cart-drawer");
const cartOverlay = document.querySelector(".cart-overlay");
const cartItemsEl = document.getElementById("cart-items");
const cartCountEl = document.querySelector(".cart-count");
const cartTotalEl = document.getElementById("cart-total");
const cartPageTotalEl = document.getElementById("cart-page-total");
const cartPageItemsEl = document.getElementById("cart-page-items");
const toast = document.getElementById("toast");

let activeCategory = "all";
let cart = loadCart();

function formatPrice(price) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  }).format(price);
}

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("juniperBeanCart"));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("juniperBeanCart", JSON.stringify(cart));
}

function renderMenu() {
  if (!menuGrid) return;
  const search = searchInput.value.trim().toLowerCase();
  const filtered = menuItems.filter(item => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = `${item.name} ${item.description} ${item.category}`.toLowerCase().includes(search);
    return matchesCategory && matchesSearch;
  });

  menuGrid.innerHTML = filtered.map(item => `
    <article class="menu-card">
      <div class="menu-image">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <span class="menu-category">${item.category}</span>
      </div>
      <div class="menu-info">
        <div class="menu-top">
          <h3>${item.name}</h3>
          <span class="menu-price">${formatPrice(item.price)}</span>
        </div>
        <p>${item.description}</p>
        <button class="add-button" type="button" data-id="${item.id}">Add to cart</button>
      </div>
    </article>
  `).join("");

  noResults.hidden = filtered.length !== 0;
}

function addToCart(id) {
  const item = menuItems.find(menuItem => menuItem.id === id);
  if (!item) return;
  const existing = cart.find(cartItem => cartItem.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: item.id, quantity: 1 });
  }
  saveCart();
  renderCart();
  showToast(`${item.name} added to your cart`);
}

function changeQuantity(id, change) {
  const item = cart.find(cartItem => cartItem.id === id);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) {
    cart = cart.filter(cartItem => cartItem.id !== id);
  }
  saveCart();
  renderCart();
}

function removeFromCart(id) {
  cart = cart.filter(cartItem => cartItem.id !== id);
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
  if (cartCountEl) cartCountEl.textContent = totalQuantity;

  if (cart.length === 0) {
    const emptyMarkup = `<div class="empty-cart"><span>☕</span><p>Your cart is waiting for something good.</p></div>`;
    if (cartItemsEl) cartItemsEl.innerHTML = emptyMarkup;
    if (cartPageItemsEl) cartPageItemsEl.innerHTML = emptyMarkup;
    if (cartTotalEl) cartTotalEl.textContent = formatPrice(0);
    if (cartPageTotalEl) cartPageTotalEl.textContent = formatPrice(0);
    return;
  }

  let total = 0;
  const cartMarkup = cart.map(cartItem => {
    const item = menuItems.find(menuItem => menuItem.id === cartItem.id);
    if (!item) return "";
    total += item.price * cartItem.quantity;
    return `
      <article class="cart-item">
        <img src="${item.image}" alt="">
        <div>
          <h3>${item.name}</h3>
          <span class="cart-item-price">${formatPrice(item.price)}</span>
          <div class="quantity-controls" aria-label="Quantity for ${item.name}">
            <button type="button" data-action="decrease" data-id="${item.id}" aria-label="Decrease quantity">−</button>
            <span>${cartItem.quantity}</span>
            <button type="button" data-action="increase" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button class="remove-item" type="button" data-action="remove" data-id="${item.id}" aria-label="Remove ${item.name}">×</button>
      </article>
    `;
  }).join("");
  if (cartItemsEl) cartItemsEl.innerHTML = cartMarkup;
  if (cartPageItemsEl) cartPageItemsEl.innerHTML = cartMarkup;
  if (cartTotalEl) cartTotalEl.textContent = formatPrice(total);
  if (cartPageTotalEl) cartPageTotalEl.textContent = formatPrice(total);
}

function openCart() {
  cartDrawer.classList.add("open");
  cartOverlay.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("cart-open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartOverlay.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("cart-open");
}

let toastTimer;
function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

if (menuGrid) {
  menuGrid.addEventListener("click", event => {
    const button = event.target.closest(".add-button");
    if (button) addToCart(Number(button.dataset.id));
  });
}

if (searchInput) searchInput.addEventListener("input", renderMenu);
if (filterButtons) {
  filterButtons.forEach(button => {
    button.addEventListener("click", () => {
      filterButtons.forEach(filter => filter.classList.remove("active"));
      button.classList.add("active");
      activeCategory = button.dataset.category;
      renderMenu();
    });
  });
}

if (cartItemsEl) {
  cartItemsEl.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === "increase") changeQuantity(id, 1);
    if (button.dataset.action === "decrease") changeQuantity(id, -1);
    if (button.dataset.action === "remove") removeFromCart(id);
  });
}
if (cartPageItemsEl) {
  cartPageItemsEl.addEventListener("click", event => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    if (button.dataset.action === "increase") changeQuantity(id, 1);
    if (button.dataset.action === "decrease") changeQuantity(id, -1);
    if (button.dataset.action === "remove") removeFromCart(id);
  });
}

const cartButton = document.querySelector(".cart-button");
const cartClose = document.querySelector(".cart-close");
if (cartButton && cartDrawer) cartButton.addEventListener("click", event => {
  event.preventDefault();
  openCart();
});
if (cartClose) cartClose.addEventListener("click", closeCart);
if (cartOverlay) cartOverlay.addEventListener("click", closeCart);

const checkoutButton = document.querySelector(".checkout-button");
if (checkoutButton) checkoutButton.addEventListener("click", () => {
  if (cart.length === 0) {
    showToast("Your cart is empty");
  } else {
    const total = cart.reduce((sum, cartItem) => {
      const item = menuItems.find(menuItem => menuItem.id === cartItem.id);
      return sum + (item ? item.price * cartItem.quantity : 0);
    }, 0);
    showToast(`Checkout total: ${formatPrice(total)}. Thank you!`);
  }
});

const menuToggle = document.querySelector(".menu-toggle");
if (menuToggle) menuToggle.addEventListener("click", event => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelector(".main-nav").classList.remove("open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");
  if (header) header.classList.toggle("scrolled", window.scrollY > 80);
});

const contactForm = document.getElementById("contact-form");
if (contactForm) contactForm.addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("form-status").textContent = "Thank you! Your note has been received.";
  event.currentTarget.reset();
});

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

document.addEventListener("keydown", event => {
  if (cartDrawer && event.key === "Escape" && cartDrawer.classList.contains("open")) closeCart();
});

renderMenu();
renderCart();
