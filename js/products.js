document.addEventListener('DOMContentLoaded', () => {
    const productsContainer = document.getElementById('all-products');
    const filterRadios = document.querySelectorAll('input[name="category"]');
    
    // Get all products from local storage
    const allProducts = getProducts();
    
    // Function to render products based on an array
    function renderProducts(productsToRender) {
        productsContainer.innerHTML = ''; // Clear container
        
        if (productsToRender.length === 0) {
            productsContainer.innerHTML = '<p>No products found in this category.</p>';
            return;
        }
        
        productsToRender.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            productCard.innerHTML = `
                <a href="product-detail.html?id=${product.id}">
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                </a>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn btn-outline" onclick="addToCart(${product.id})">Add to Cart</button>
                </div>
            `;
            productsContainer.appendChild(productCard);
        });
    }

    // Initial render of all products
    renderProducts(allProducts);

    // Add event listeners to filter radios
    filterRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            const selectedCategory = e.target.value;
            
            if (selectedCategory === 'all') {
                renderProducts(allProducts);
            } else {
                const filtered = allProducts.filter(p => p.category === selectedCategory);
                renderProducts(filtered);
            }
        });
    });
});
