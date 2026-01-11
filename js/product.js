// ===== SHOPPING CART FUNCTIONALITY =====

let cart = JSON.parse(localStorage.getItem('bookCart')) || [];

// Add to cart function
function addToCart(bookName, price) {
    const item = {
        id: Date.now(),
        name: bookName,
        price: price,
        quantity: 1
    };

    // Check if item already exists
    const existingItem = cart.find(cartItem => cartItem.name === bookName);

    if (existingItem) {
        existingItem.quantity += 1;
        showNotification(`${bookName} quantity increased!`, 'info');
    } else {
        cart.push(item);
        showNotification(`${bookName} added to cart!`, 'success');
    }

    // Save to localStorage
    localStorage.setItem('bookCart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count display
function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    console.log(`Cart items: ${totalItems}`);
    // You can add a cart icon with count badge here
}

// Show notification
function showNotification(message, type = 'info') {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#1fc76a' : type === 'error' ? '#ff4444' : '#3c7cc5'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        font-family: 'Poppins', sans-serif;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    // Remove after 2 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 100; // Account for fixed navbar
            const targetPosition = target.offsetTop - offset;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });

            // Update active link
            document.querySelectorAll('.vertical-nav a, .nav-right a').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// ===== ACTIVE SECTION HIGHLIGHTING =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.category-section');
    const navLinks = document.querySelectorAll('.vertical-nav a');

    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== SEARCH FUNCTIONALITY (BONUS) =====
function searchBooks(query) {
    const books = document.querySelectorAll('.image-holder');
    const lowerQuery = query.toLowerCase();

    books.forEach(book => {
        const bookName = book.querySelector('img').alt.toLowerCase();
        if (bookName.includes(lowerQuery)) {
            book.style.display = 'block';
        } else {
            book.style.display = 'none';
        }
    });
}

// ===== CART ICON CLICK HANDLERS =====
document.querySelectorAll('.fa-shopping-cart').forEach(icon => {
    icon.addEventListener('click', function () {
        const button = this.parentElement.querySelector('button');
        if (button) {
            button.click();
        }
    });
});

// ===== ANIMATIONS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    console.log('📚 Product Page Loaded Successfully!');
    console.log(`Current cart:`, cart);
});

// ===== VIEW CART FUNCTION =====
function viewCart() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'info');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let cartHTML = '<div style="background: white; padding: 20px; border-radius: 10px; max-width: 500px;">';
    cartHTML += '<h2 style="color: #162938; margin-bottom: 20px;">🛒 Your Cart</h2>';

    cart.forEach(item => {
        cartHTML += `
            <div style="border-bottom: 1px solid #ddd; padding: 10px 0; display: flex; justify-content: space-between;">
                <span>${item.name} (x${item.quantity})</span>
                <span>₹${item.price * item.quantity}</span>
            </div>
        `;
    });

    cartHTML += `
        <div style="margin-top: 20px; font-weight: bold; font-size: 1.2em; color: #162938;">
            Total: ₹${total}
        </div>
        <button onclick="checkout()" style="margin-top: 20px; width: 100%; padding: 12px; background: #1fc76a; color: white; border: none; border-radius: 6px; cursor: pointer; font-weight: 600;">
            Proceed to Checkout
        </button>
    `;
    cartHTML += '</div>';

    console.log('Cart contents:', cart);
    alert(`Cart Total: ₹${total}\nItems: ${cart.length}`);
}

// ===== CHECKOUT FUNCTION =====
function checkout() {
    if (cart.length === 0) {
        showNotification('Your cart is empty!', 'error');
        return;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    showNotification(`Checkout: ₹${total}. Feature coming soon!`, 'success');

    // In a real application, this would redirect to a checkout page
    console.log('Proceeding to checkout with:', cart);
}

console.log('📚 Book Store - Product Page JavaScript Loaded!');
