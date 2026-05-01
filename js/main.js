// Function to update the cart count in the navbar
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Calculate total quantity
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    // Update all cart count elements (in case there are multiple)
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(el => {
        el.textContent = totalItems;
        // Hide badge if empty
        el.style.display = totalItems > 0 ? 'flex' : 'none';
    });
}

// Check login status and update navbar if user is logged in
function checkLoginStatus() {
    const currentUser = localStorage.getItem('currentUser');
    const loginLink = document.getElementById('login-link');
    
    if (currentUser && loginLink) {
        loginLink.textContent = 'Profile';
        loginLink.href = '#'; // Could point to a profile page
        
        // Add a logout button
        const navLinks = document.querySelector('.nav-links');
        if (navLinks && !document.getElementById('logout-btn')) {
            const logoutBtn = document.createElement('a');
            logoutBtn.href = '#';
            logoutBtn.id = 'logout-btn';
            logoutBtn.textContent = 'Logout';
            logoutBtn.onclick = (e) => {
                e.preventDefault();
                localStorage.removeItem('currentUser');
                window.location.reload();
            };
            navLinks.appendChild(logoutBtn);
        }
    }
}

// Run when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    checkLoginStatus();
});
