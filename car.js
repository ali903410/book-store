window.addEventListener('DOMContentLoaded', () => {
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      backToTop.classList.remove('hidden');
    } else {
      backToTop.classList.add('hidden');
    }
  });

  backToTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
});
    // عند الضغط على الزر، العودة للأعلى بسلاسة
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });

// cart.js

// جلب السلة من localStorage أو إنشاء مصفوفة فارغة
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM عناصر السلة
const cartItemsContainer = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');

// ------------------------
// دوال السلة
// ------------------------

function addToCart(name, price) {
  const existingProduct = cart.find(item => item.name === name);
  if (existingProduct) {
    existingProduct.quantity += 1;
  } else {
    cart.push({ name, price, quantity: 1 });
  }
  saveCart();
  renderCart();
  updateCartCount();
  alert('${name} تم إضافته إلى السلة');
}

function removeFromCart(name) {
  cart = cart.filter(item => item.name !== name);
  saveCart();
  renderCart();
  updateCartCount();
}

function clearCart() {
  cart = [];
  saveCart();
  renderCart();
  updateCartCount();
}

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

function calculateTotal() {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}

function renderCart() {
  if (!cartItemsContainer) return;
  cartItemsContainer.innerHTML = '';
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = '<p class="text-gray-500">السلة فارغة</p>';
    cartTotal.textContent = '0 جنيه';
    return;
  }

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'bg-white p-3 rounded-xl shadow flex justify-between items-center';
    div.innerHTML = `
      <div>
        <h4 class="font-semibold">${item.name}</h4>
        <p>${item.price} جنيه × ${item.quantity}</p>
      </div>
      <button onclick="removeFromCart('${item.name}')" class="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition">
        ❌ إزالة
      </button>
    `;
    cartItemsContainer.appendChild(div);
  });

  cartTotal.textContent = calculateTotal() + ' جنيه';
}

// ------------------------
// تحديث عداد أيقونة السلة
// ------------------------
function updateCartCount() {
  const countElement = document.getElementById('cart-count');
  if (!countElement) return;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  countElement.textContent = totalItems;
}

// ------------------------
// عند تحميل الصفحة
// ------------------------
document.addEventListener('DOMContentLoaded', () => {
  renderCart();
  updateCartCount();
});