// Sample product data
const products = [
    {
        id: 1,
        name: "Supreme Box Logo Hoodie",
        brand: "Supreme",
        price: 450,
        originalPrice: 650,
        image: "supremebox.jpg",
        category: "hoodies",
        description: "Authentic Supreme Box Logo Hoodie from FW18 collection. Brand new with tags.",
        badge: "Exclusive"
    },
    {
        id: 2,
        name: "Off-White Industrial Belt",
        brand: "Off-White",
        price: 180,
        originalPrice: 250,
        image: "Off-White Industrial Belt.jpg",
        category: "accessories",
        description: "Original Off-White industrial belt with signature yellow buckle.",
        badge: "Hot"
    },
    {
        id: 3,
        name: "Fear of God Essentials Tee",
        brand: "Fear of God",
        price: 90,
        originalPrice: 140,
        image: "Fear of God Essentials Tee.jpg",
        category: "shirts",
        description: "Essentials tee in perfect condition. Classic black colorway.",
        badge: null
    },
    {
        id: 4,
        name: "Palace Skateboards Tricot Pant",
        brand: "Palace",
        price: 140,
        originalPrice: 200,
        image: "Palace Skateboards Tricot Pant.jpg",
        category: "pants",
        description: "Palace tricot pants with side stripes. Minimal wear.",
        badge: null
    },
    {
        id: 5,
        name: "Stone Island Shadow Project Jacket",
        brand: "Stone Island",
        price: 550,
        originalPrice: 800,
        image: "Stone Island Shadow Project Jacket.jpg",
        category: "jackets",
        description: "Rare Shadow Project jacket. Excellent condition with all tags.",
        badge: "Rare"
    },
    {
        id: 6,
        name: "Bape Shark Full Zip Hoodie",
        brand: "A Bathing Ape",
        price: 380,
        originalPrice: 520,
        image: "Bape Shark Full Zip Hoodie.jpg",
        category: "hoodies",
        description: "Iconic Bape Shark hoodie in blue colorway. Gently used.",
        badge: "Iconic"
    },
    {
        id: 7,
        name: "Stüssy Stock Logo Tee",
        brand: "Stüssy",
        price: 65,
        originalPrice: 95,
        image: "Stüssy Stock Logo Tee.jpg",
        category: "shirts",
        description: "Classic Stüssy stock logo tee. Perfect condition.",
        badge: null
    },
    {
        id: 8,
        name: "Kith x Nike Shorts",
        brand: "Kith",
        price: 110,
        originalPrice: 160,
        image: "Kith x Nike Shorts.jpg",
        category: "pants",
        description: "Kith x Nike collaboration shorts. Excellent condition.",
        badge: null
    },
    {
        id: 9,
        name: "Patagonia Fleece Jacket",
        brand: "Patagonia",
        price: 140,
        originalPrice: 220,
        image: "Patagonia Fleece Jacket.jpg",
        category: "jackets",
        description: "Vintage Patagonia fleece jacket. Great condition.",
        badge: "Vintage"
    },
    {
        id: 10,
        name: "Nike SB Dunk Low",
        brand: "Nike",
        price: 280,
        originalPrice: 350,
        image: "Nike sb dunk low.jpg",
        category: "accessories",
        description: "Rare Nike SB Dunk Low in deadstock condition.",
        badge: "Deadstock"
    },
    {
        id: 11,
        name: "Carhartt WIP Jacket",
        brand: "Carhartt",
        price: 120,
        originalPrice: 180,
        image: "carhartt WIP Jacket.jpg",
        category: "jackets",
        description: "Carhartt WIP classic jacket. Minimal wear.",
        badge: null
    },
    {
        id: 12,
        name: "The North Face Nuptse",
        brand: "The North Face",
        price: 220,
        originalPrice: 320,
        image: "The North Face Nuptse.jpg",
        category: "jackets",
        description: "The North Face Nuptse jacket in excellent condition.",
        badge: "Classic"
    }
];

// New drops (subset of products)
const newDrops = products.slice(0, 4);

// Sample brand data
const brands = [
    { name: "Brand 1", image: "logo1.jpg" },
    { name: "Brand 2", image: "logo2.jpg" },
    { name: "Brand 3", image: "logo3.jpg" },
    { name: "Brand 4", image: "logo4.jpg" },
    { name: "Brand 5", image: "logo5.jpg" },
    { name: "Brand 6", image: "logo6.jpg" },
    { name: "Brand 7", image: "logo7.jpg" },
    { name: "Brand 8", image: "logo8.jpg" },
    { name: "Brand 9", image: "logo9.jpg" },
    { name: "Brand 10", image: "logo10.jpg" },
    { name: "Brand 11", image: "logo11.jpg" },
    { name: "Brand 12", image: "logo12.jpg" }
];

// Shopping cart
let cart = [];

// DOM elements
const productContainer = document.getElementById('productContainer');
const newDropsContainer = document.getElementById('newDropsContainer');
const brandContainer = document.getElementById('brandContainer');
const cartCount = document.getElementById('cartCount');
const cartIcon = document.getElementById('cartIcon');
const cartModal = new bootstrap.Modal(document.getElementById('cartModal'));
const productModal = new bootstrap.Modal(document.getElementById('productModal'));
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const loadMoreBtn = document.getElementById('loadMoreBtn');
const subscribeForm = document.getElementById('subscribeForm');
const addToCartBtn = document.getElementById('addToCartBtn');
const toastContainer = document.querySelector('.toast-container');
const filterBtns = document.querySelectorAll('.filter-btn');
const sizeBtns = document.querySelectorAll('.size-btn');
const qtyBtns = document.querySelectorAll('.qty-btn');

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    renderNewDrops();
    renderProducts(products.slice(0, 6));
    renderBrands();
    
    // Event listeners
    cartIcon.addEventListener('click', function(e) {
        e.preventDefault();
        renderCart();
        cartModal.show();
    });
    
    // Filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            const filtered = filter === 'all' 
                ? products 
                : products.filter(p => p.category === filter);
            
            renderProducts(filtered);
        });
    });
    
    // Load more button
    loadMoreBtn.addEventListener('click', function() {
        const currentProducts = productContainer.querySelectorAll('.product-card').length;
        const nextProducts = products.slice(currentProducts, currentProducts + 3);
        renderProducts(nextProducts, true);
        
        if (currentProducts + 3 >= products.length) {
            loadMoreBtn.style.display = 'none';
        }
    });
    
    // Subscribe form
    subscribeForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = this.querySelector('input[type="email"]').value;
        showToast(`Successfully subscribed with ${email}!`, 'success');
        this.reset();
    });
    
    // Size buttons in modal
    sizeBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            sizeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Quantity buttons in modal
    qtyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const input = document.getElementById('quantitySelect');
            const currentValue = parseInt(input.value);
            
            if (this.classList.contains('minus')) {
                if (currentValue > 1) {
                    input.value = currentValue - 1;
                }
            } else if (this.classList.contains('plus')) {
                if (currentValue < 10) {
                    input.value = currentValue + 1;
                }
            }
        });
    });
    
    // Add to cart button
    addToCartBtn.addEventListener('click', function() {
        const productId = parseInt(this.dataset.productId);
        const size = document.querySelector('.size-btn.active').dataset.size;
        const quantity = parseInt(document.getElementById('quantitySelect').value);
        
        addToCart(productId, size, quantity);
        productModal.hide();
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Render new drops
function renderNewDrops() {
    newDropsContainer.innerHTML = '';
    
    newDrops.forEach(product => {
        const dropCard = document.createElement('div');
        dropCard.className = 'new-drop-card';
        
        dropCard.innerHTML = `
            <div class="card-img-container">
                <img src="${product.image}" class="card-img" alt="${product.name}">
                ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
            </div>
            <div class="new-drop-content">
                <div class="new-drop-title">${product.name}</div>
                <div class="new-drop-price">$${product.price}</div>
            </div>
        `;
        
        dropCard.addEventListener('click', () => showProductModal(product.id));
        newDropsContainer.appendChild(dropCard);
    });
}

// Render products
function renderProducts(productsToRender, append = false) {
    if (!append) {
        productContainer.innerHTML = '';
    }
    
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'col-lg-4 col-md-6';
        
        const discountPercent = Math.round((1 - product.price / product.originalPrice) * 100);
        
        productCard.innerHTML = `
            <div class="card product-card">
                <div class="card-img-container">
                    <img src="${product.image}" class="card-img-top" alt="${product.name}">
                    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
                    <div class="product-actions">
                        <button class="product-action-btn quick-view" data-id="${product.id}">QUICK VIEW</button>
                        <button class="product-action-btn add-to-cart" data-id="${product.id}">ADD TO CART</button>
                    </div>
                </div>
                <div class="card-body">
                    <div class="product-brand">${product.brand}</div>
                    <h5 class="product-name">${product.name}</h5>
                    <div class="product-price">
                        $${product.price}
                        <span class="original-price">$${product.originalPrice}</span>
                        <span class="discount">-${discountPercent}%</span>
                    </div>
                </div>
            </div>
        `;
        
        productContainer.appendChild(productCard);
    });
    
    // Add event listeners to product action buttons
    document.querySelectorAll('.quick-view').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.id);
            showProductModal(productId);
        });
    });
    
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const productId = parseInt(this.dataset.id);
            addToCart(productId, 'L', 1);
        });
    });
}

// Render brands
function renderBrands() {
    brandContainer.innerHTML = '';
    
    brands.forEach(brand => {
        const brandCard = document.createElement('div');
        brandCard.className = 'col-6 col-md-4 col-lg-3 col-xl-2';
        
        brandCard.innerHTML = `
            <div class="brand-card">
                <img src="${brand.image}" alt="${brand.name}" class="brand-logo">
            </div>
        `;
        
        brandContainer.appendChild(brandCard);
    });
}

// Show product modal
function showProductModal(productId) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    document.getElementById('modalProductImage').src = product.image;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductBrand').textContent = product.brand;
    document.getElementById('modalProductPrice').textContent = `$${product.price}`;
    document.getElementById('modalProductOriginalPrice').textContent = `$${product.originalPrice}`;
    document.getElementById('modalProductDescription').textContent = product.description;
    document.getElementById('addToCartBtn').dataset.productId = productId;
    
    // Reset size and quantity
    document.querySelectorAll('.size-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.size === 'L') {
            btn.classList.add('active');
        }
    });
    document.getElementById('quantitySelect').value = 1;
    
    productModal.show();
}

// Add to cart
function addToCart(productId, size, quantity) {
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            size,
            quantity
        });
    }
    
    updateCartCount();
    showToast(`${product.name} added to cart!`, 'success');
}

// Update cart count
function updateCartCount() {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Render cart
function renderCart() {
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center py-4">Your cart is empty.</p>';
        cartTotal.textContent = '$0';
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="text-muted">${item.brand} | Size: ${item.size}</div>
                    <div class="cart-item-price">$${item.price} x ${item.quantity} = $${itemTotal}</div>
                </div>
                <div class="d-flex align-items-center">
                    <select class="form-select cart-item-quantity me-2" data-id="${item.id}" data-size="${item.size}">
                        <option value="1" ${item.quantity === 1 ? 'selected' : ''}>1</option>
                        <option value="2" ${item.quantity === 2 ? 'selected' : ''}>2</option>
                        <option value="3" ${item.quantity === 3 ? 'selected' : ''}>3</option>
                    </select>
                    <i class="bi bi-trash remove-item" data-id="${item.id}" data-size="${item.size}"></i>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
    cartTotal.textContent = `$${total}`;
    
    // Add event listeners to quantity selects
    document.querySelectorAll('.cart-item-quantity').forEach(select => {
        select.addEventListener('change', function() {
            const id = parseInt(this.dataset.id);
            const size = this.dataset.size;
            const quantity = parseInt(this.value);
            
            updateCartItemQuantity(id, size, quantity);
        });
    });
    
    // Add event listeners to remove buttons
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = parseInt(this.dataset.id);
            const size = this.dataset.size;
            
            removeCartItem(id, size);
        });
    });
}

// Update cart item quantity
function updateCartItemQuantity(id, size, quantity) {
    const item = cart.find(item => item.id === id && item.size === size);
    
    if (!item) return;
    
    item.quantity = quantity;
    updateCartCount();
    renderCart();
}

// Remove cart item
function removeCartItem(id, size) {
    cart = cart.filter(item => !(item.id === id && item.size === size));
    updateCartCount();
    renderCart();
    showToast('Item removed from cart', 'success');
}

// Show toast notification
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `custom-toast`;
    
    const icon = type === 'success' ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill';
    
    toast.innerHTML = `
        <i class="bi ${icon} me-2"></i>
        <span>${message}</span>
    `;
    
    toastContainer.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => {
            toastContainer.removeChild(toast);
        }, 300);
    }, 3000);
}

// Animate elements on scroll
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Parallax effect for hero image
    const heroImage = document.querySelector('.hero-image');
    if (heroImage) {
        heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    // Fade in elements
    document.querySelectorAll('.fade-in').forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});