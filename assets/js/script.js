'use strict';

// --- EXISTING MODAL & MENU LOGIC ---
const modal = document.querySelector('[data-modal]');
const modalCloseBtn = document.querySelector('[data-modal-close]');
const modalCloseOverlay = document.querySelector('[data-modal-overlay]');
if(modalCloseOverlay) modalCloseOverlay.addEventListener('click', () => modal.classList.add('closed'));
if(modalCloseBtn) modalCloseBtn.addEventListener('click', () => modal.classList.add('closed'));

const notificationToast = document.querySelector('[data-toast]');
const toastCloseBtn = document.querySelector('[data-toast-close]');
if(toastCloseBtn) toastCloseBtn.addEventListener('click', () => notificationToast.classList.add('closed'));

const mobileMenuOpenBtn = document.querySelectorAll('[data-mobile-menu-open-btn]');
const mobileMenu = document.querySelectorAll('[data-mobile-menu]');
const mobileMenuCloseBtn = document.querySelectorAll('[data-mobile-menu-close-btn]');
const overlay = document.querySelector('[data-overlay]');

for (let i = 0; i < mobileMenuOpenBtn.length; i++) {
  const mobileMenuCloseFunc = function () {
    mobileMenu[i].classList.remove('active');
    overlay.classList.remove('active');
  }
  mobileMenuOpenBtn[i].addEventListener('click', function () {
    mobileMenu[i].classList.add('active');
    overlay.classList.add('active');
  });
  mobileMenuCloseBtn[i].addEventListener('click', mobileMenuCloseFunc);
  overlay.addEventListener('click', mobileMenuCloseFunc);
}

const accordionBtn = document.querySelectorAll('[data-accordion-btn]');
const accordion = document.querySelectorAll('[data-accordion]');
for (let i = 0; i < accordionBtn.length; i++) {
  accordionBtn[i].addEventListener('click', function () {
    const clickedBtn = this.nextElementSibling.classList.contains('active');
    for (let i = 0; i < accordion.length; i++) {
      if (clickedBtn) break;
      if (accordion[i].classList.contains('active')) {
        accordion[i].classList.remove('active');
        accordionBtn[i].classList.remove('active');
      }
    }
    this.nextElementSibling.classList.toggle('active');
    this.classList.toggle('active');
  });
}

// --- NEW FEATURES FOR URBAN LIFESTYLE ---

// 1. Dark Mode Toggle
const themeBtn = document.querySelector('#theme-toggle-btn');
const body = document.body;

// Check saved theme, default to 'dark' if it has never been set
let currentTheme = localStorage.getItem('theme');
if (!currentTheme) {
  currentTheme = 'dark';
  localStorage.setItem('theme', 'dark');
}

// Apply the theme on page load
if (currentTheme === 'dark') {
  body.setAttribute('data-theme', 'dark');
}

// Toggle logic for the button
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    if (body.getAttribute('data-theme') === 'dark') {
      body.removeAttribute('data-theme');
      localStorage.setItem('theme', 'light');
    } else {
      body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
  });
}

// 2. Search Functionality
const searchField = document.querySelector('.search-field');
const searchBtn = document.querySelector('.search-btn');
const products = document.querySelectorAll('.showcase');

function filterProducts(query) {
  const lowerQuery = query.toLowerCase();
  products.forEach(product => {
    const title = product.querySelector('.showcase-title')?.innerText.toLowerCase() || '';
    const category = product.querySelector('.showcase-category')?.innerText.toLowerCase() || '';
    if(title.includes(lowerQuery) || category.includes(lowerQuery)) {
      product.style.display = 'flex'; 
    } else {
      product.style.display = 'none';
    }
  });
}

if(searchField) {
  searchField.addEventListener('keyup', (e) => filterProducts(e.target.value));
  if(searchBtn) searchBtn.addEventListener('click', () => filterProducts(searchField.value));
}

// 3. Category Filtering (Clicking Sections)
const categoryLinks = document.querySelectorAll('.menu-category a, .sidebar-submenu-title, .footer-category-link');
categoryLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    const text = e.target.innerText.trim().toLowerCase();
    if(text && text !== 'home' && text !== 'blog' && text !== 'hot offers') {
      e.preventDefault();
      filterProducts(text);
      document.querySelectorAll('.active').forEach(el => el.classList.remove('active'));
      const productMain = document.querySelector('.product-main');
      if(productMain) window.scrollTo({ top: productMain.offsetTop, behavior: 'smooth' });
    }
  });
});

// 4. Product Routing (Opening in SAME window with Stock/Details)
products.forEach(product => {
  product.style.cursor = 'pointer';
  product.addEventListener('click', (e) => {
    // Prevent routing if clicking action buttons (like heart/eye)
    if(e.target.closest('.showcase-actions') || e.target.closest('.add-cart-btn')) return;
    
    e.preventDefault();
    const title = product.querySelector('.showcase-title')?.innerText || 'Urban Lifestyle Item';
    const price = product.querySelector('.price')?.innerText || '৳0.00';
    let imgEl = product.querySelector('.product-img.default') || product.querySelector('.showcase-img');
    const imgSrc = imgEl ? imgEl.src : '';
    
    // Extract description if available, otherwise generate a detailed one
    const descEl = product.querySelector('.showcase-desc');
    const desc = descEl ? descEl.innerText : `Premium quality ${title.toLowerCase()} crafted for the modern Urban Lifestyle. Designed for durability, comfort, and everyday style. Available exclusively at our store with fast shipping and easy returns.`;
    
    // Extract stock if available, otherwise generate a realistic stock number
    let stock = Math.floor(Math.random() * 50) + 5; 
    const stockEl = product.querySelector('.showcase-status .wrapper p:nth-child(2) b');
    if(stockEl) stock = stockEl.innerText;

    // Save to local storage to pass to the next page
    localStorage.setItem('selectedProductTitle', title);
    localStorage.setItem('selectedProductPrice', price);
    localStorage.setItem('selectedProductImg', imgSrc);
    localStorage.setItem('selectedProductDesc', desc);
    localStorage.setItem('selectedProductStock', stock);

    // Open in SAME tab
    window.location.href = 'product.html';
  });
});