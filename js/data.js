// Initial products to load if localStorage is empty
const defaultProducts = [
    {
        id: 1,
        name: "Classic White Tee",
        price: 25.00,
        category: "tshirts",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        description: "A premium cotton classic white t-shirt. Essential for any streetwear wardrobe."
    },
    {
        id: 2,
        name: "Urban Black Hoodie",
        price: 55.00,
        category: "hoodies",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        description: "Comfortable and stylish black hoodie with a relaxed fit."
    },
    {
        id: 3,
        name: "Vintage Denim Jacket",
        price: 89.99,
        category: "jackets",
        image: "https://images.unsplash.com/photo-1495105787522-5334e3ffa0ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        description: "Classic blue denim jacket with a vintage wash."
    },
    {
        id: 4,
        name: "Street Cargo Pants",
        price: 45.00,
        category: "pants",
        image: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        description: "Durable cargo pants with multiple pockets. Perfect for daily wear."
    },
    {
        id: 5,
        name: "Graphic Print Tee",
        price: 30.00,
        category: "tshirts",
        image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        description: "Bold graphic print t-shirt. Stand out from the crowd."
    },
    {
        id: 6,
        name: "Oversized Puffer Jacket",
        price: 120.00,
        category: "jackets",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60",
        description: "Keep warm and look fresh with this oversized puffer jacket."
    }
];

// Initialize data in LocalStorage if it doesn't exist
function initData() {
    if (!localStorage.getItem('products')) {
        localStorage.setItem('products', JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem('cart')) {
        localStorage.setItem('cart', JSON.stringify([]));
    }
}

// Get products from LocalStorage
function getProducts() {
    return JSON.parse(localStorage.getItem('products')) || [];
}

// Get a single product by ID
function getProductById(id) {
    const products = getProducts();
    return products.find(p => p.id === parseInt(id));
}

// Get cart items from LocalStorage
function getCart() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Save cart to LocalStorage
function saveCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount(); // Defined in main.js
}

// Add item to cart
function addToCart(productId) {
    const product = getProductById(productId);
    if (!product) return;

    const cart = getCart();
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart(cart);
    alert(`${product.name} added to cart!`);
}

// Run initialization
initData();
