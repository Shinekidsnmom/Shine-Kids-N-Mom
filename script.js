// Database updated with Star Ratings and Reviews
const products = [
    { id: 1, name: "Wireless Bluetooth Headphones", price: 1250, rating: 4.5, reviews: 24, category: "electronics", image: "https://unsplash.com" },
    { id: 2, name: "Smart Fitness Watch Series 7", price: 2400, rating: 4.8, reviews: 112, category: "electronics", image: "https://unsplash.com" },
    { id: 3, name: "Premium Leather Men's Wallet", price: 850, rating: 4.2, reviews: 15, category: "fashion", image: "https://unsplash.com" },
    { id: 4, name: "Ergonomic Matte Gaming Mouse", price: 1100, rating: 4.6, reviews: 56, category: "electronics", image: "https://unsplash.com" },
    { id: 5, name: "Casual Cotton T-Shirt for Men", price: 450, rating: 4.0, reviews: 8, category: "fashion", image: "https://unsplash.com" },
    { id: 6, name: "Luxury Ceramic Flower Vase", price: 1800, rating: 4.7, reviews: 32, category: "home", image: "https://unsplash.com" }
];

const bannerImages = [
    "https://unsplash.com",
    "https://unsplash.com",
    "https://unsplash.com"
];

let cart = [];
let currentSlideIndex = 0;
const productsContainer = document.getElementById('products-container');

// Render Products Grid System with Stars Engine
function displayProducts(productsArray) {
    productsContainer.innerHTML = "";
    if (productsArray.length === 0) {
        productsContainer.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 20px;">No products found.</p>`;
        return;
    }
    productsArray.forEach(product => {
        // Generate Star icons based on numerical rating metric
        let starHtml = '';
        for(let i=1; i<=5; i++) {
            if(i <= Math.floor(product.rating)) {
                starHtml += `<i class="fa-solid fa-star"></i>`;
            } else {
                starHtml += `<i class="fa-regular fa-star"></i>`;
            }
        }

        productsContainer.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h4>${product.name}</h4>
                <div class="rating">${starHtml} <span>(${product.reviews})</span></div>
                <p class="price">৳${product.price}</p>
                <button class="add-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    });
}

// Live Search Filter Engine
function searchProducts() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(product => product.name.toLowerCase().includes(query));
    displayProducts(filtered);
}

// Category Sort Engine
function filterCategory(category) {
    document.getElementById('section-title').innerText = category.toUpperCase();
    if (category === 'all') {
        displayProducts(products);
    } else {
        const filtered = products.filter(product => product.category === category);
        displayProducts(filtered);
    }
}

// Slider Engine
function showSlide() {
    document.getElementById('sliderImage').src = bannerImages[currentSlideIndex];
}
function nextSlide() {
    currentSlideIndex = (currentSlideIndex + 1) % bannerImages.length;
    showSlide();
}
function prevSlide() {
    currentSlideIndex = (currentSlideIndex - 1 + bannerImages.length) % bannerImages.length;
    showSlide();
}
setInterval(nextSlide, 5000);

// Basic Cart Core
function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
}
function addToCart(productId) {
    const item = products.find(p => p.id === productId);
    cart.push(item);
    updateCartUI();
}
function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.length;
    const cartContainer = document.getElementById('cart-items-container');
    const totalContainer = document.getElementById('cart-total');
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `<p class="empty-msg">Your cart is empty.</p>`;
        totalContainer.innerText = "0";
        return;
    }
    cartContainer.innerHTML = "";
    let totalPrice = 0;
    cart.forEach((item, index) => {
        totalPrice += item.price;
        cartContainer.innerHTML += `
            <div class="cart-item">
                <div><h5>${item.name}</h5><small>৳${item.price}</small></div>
                <i class="fa-solid fa-trash" style="color:red; cursor:pointer;" onclick="removeFromCart(${index})"></i>
            </div>
        `;
    });
    totalContainer.innerText = totalPrice;
}
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// NEW EXTENDED MODAL WINDOW SYSTEMS
function openCheckout() {
    if(cart.length === 0) {
        alert("Your cart is empty! Add products first.");
        return;
    }
    toggleCart(); // Close cart drawer slider
    document.getElementById('checkoutModal').classList.add('show');
}

function closeCheckout() {
    document.getElementById('checkoutModal').classList.remove('show');
}

function selectPayment(method) {
    const detailsDiv = document.getElementById('paymentDetails');
    const textLabel = document.getElementById('paymentText');
    detailsDiv.style.display = "block";
    textLabel.innerText = `Pay with ${method}:`;
}

function placeOrder() {
    alert("Success! Your order has been placed. Thank you for shopping!");
    cart = []; // Flush the cart memory structure
    updateCartUI();
    closeCheckout();
}

// Initialization Initializer
displayProducts(products);