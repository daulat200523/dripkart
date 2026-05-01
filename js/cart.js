document.addEventListener('DOMContentLoaded', () => {
    const cartWrapper = document.getElementById('cart-wrapper');
    
    function renderCart() {
        const cart = getCart();
        
        if (cart.length === 0) {
            cartWrapper.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <h2>Your cart is empty</h2>
                    <br>
                    <a href="products.html" class="btn">Continue Shopping</a>
                </div>
            `;
            return;
        }

        let cartHTML = '<div class="cart-items">';
        let subtotal = 0;

        cart.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;
            
            cartHTML += `
                <div class="cart-item">
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                        <div>
                            <h4>${item.name}</h4>
                            <p>$${item.price.toFixed(2)}</p>
                        </div>
                    </div>
                    <div class="quantity-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                    <div>
                        <p style="font-weight: bold; margin-bottom: 5px;">$${itemTotal.toFixed(2)}</p>
                        <button class="remove-btn" onclick="removeItem(${index})">Remove</button>
                    </div>
                </div>
            `;
        });
        
        cartHTML += '</div>';

        // Summary Section
        const tax = subtotal * 0.10; // 10% tax
        const total = subtotal + tax;

        cartHTML += `
            <div class="cart-summary">
                <h3>Order Summary</h3>
                <br>
                <div class="summary-row">
                    <span>Subtotal</span>
                    <span>$${subtotal.toFixed(2)}</span>
                </div>
                <div class="summary-row">
                    <span>Estimated Tax (10%)</span>
                    <span>$${tax.toFixed(2)}</span>
                </div>
                <div class="summary-row summary-total">
                    <span>Total</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
                <button class="btn" style="width: 100%; margin-top: 1.5rem;" onclick="proceedToCheckout()">Proceed to Checkout</button>
            </div>
        `;

        cartWrapper.innerHTML = cartHTML;
    }

    // Make functions globally available so inline onclick can use them
    window.updateQuantity = function(index, change) {
        const cart = getCart();
        if (cart[index]) {
            cart[index].quantity += change;
            if (cart[index].quantity <= 0) {
                cart.splice(index, 1);
            }
            saveCart(cart);
            renderCart();
        }
    };

    window.removeItem = function(index) {
        const cart = getCart();
        cart.splice(index, 1);
        saveCart(cart);
        renderCart();
    };

    window.proceedToCheckout = function() {
        const currentUser = localStorage.getItem('currentUser');
        if (!currentUser) {
            alert('Please login to proceed to checkout!');
            window.location.href = 'login.html';
        } else {
            window.location.href = 'checkout.html';
        }
    };

    // Initial render
    renderCart();
});
