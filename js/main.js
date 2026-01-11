// ===== DOM ELEMENTS =====
const wrapper = document.querySelector('.wrapper');
const loginLink = document.querySelector('.login-link');
const registerLink = document.querySelector('.register-link');
const btnPopups = document.querySelectorAll('.btnLogin-popup');
const iconClose = document.querySelector('.icon-close');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');

// ===== EVENT LISTENERS =====

// Open register form
if (registerLink) {
    registerLink.addEventListener('click', (e) => {
        e.preventDefault();
        wrapper.classList.add('active');
    });
}

// Open login form
if (loginLink) {
    loginLink.addEventListener('click', (e) => {
        e.preventDefault();
        wrapper.classList.remove('active');
    });
}

// Open popup (multiple buttons support)
btnPopups.forEach(btn => {
    btn.addEventListener('click', () => {
        wrapper.classList.add('active-popup');
    });
});

// Close popup
if (iconClose) {
    iconClose.addEventListener('click', () => {
        wrapper.classList.remove('active-popup');
        wrapper.classList.remove('active');
    });
}

// Close popup when clicking outside
window.addEventListener('click', (e) => {
    if (e.target === wrapper) {
        wrapper.classList.remove('active-popup');
        wrapper.classList.remove('active');
    }
});

// ===== FORM HANDLING =====

// Login Form Submission
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        const rememberMe = document.getElementById('rememberMe').checked;

        // Basic validation
        if (!email || !password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        // Email validation
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Simulate login (replace with actual API call)
        console.log('Login attempt:', { email, password, rememberMe });
        showNotification('Login successful! Redirecting...', 'success');

        // Store user data (in real app, use secure methods)
        if (rememberMe) {
            localStorage.setItem('userEmail', email);
        }

        // Mark user as logged in
        localStorage.setItem('isLoggedIn', 'true');

        // Redirect to product page after 1.5 seconds
        setTimeout(() => {
            window.location.href = 'product-new.html';
        }, 1500);
    });
}

// Register Form Submission
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const username = document.getElementById('registerUsername').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;

        // Validation
        if (!username || !email || !password) {
            showNotification('Please fill in all fields', 'error');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        if (password.length < 6) {
            showNotification('Password must be at least 6 characters', 'error');
            return;
        }

        if (!agreeTerms) {
            showNotification('Please agree to terms and conditions', 'error');
            return;
        }

        // Simulate registration (replace with actual API call)
        console.log('Registration attempt:', { username, email, password });
        showNotification('Registration successful! Redirecting to books...', 'success');

        // Mark user as logged in
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);

        // Redirect to product page after 1.5 seconds
        setTimeout(() => {
            window.location.href = 'product-new.html';
        }, 1500);
    });
}

// ===== UTILITY FUNCTIONS =====

// Email validation
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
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

    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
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

// ===== SMOOTH SCROLLING =====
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

// ===== WELCOME MESSAGE =====
window.addEventListener('load', () => {
    const storedEmail = localStorage.getItem('userEmail');
    if (storedEmail) {
        console.log('Welcome back,', storedEmail);
    }
});

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', (e) => {
    // ESC to close popup
    if (e.key === 'Escape' && wrapper.classList.contains('active-popup')) {
        wrapper.classList.remove('active-popup');
        wrapper.classList.remove('active');
    }
});

// ===== BROWSE BOOKS LOGIN PROTECTION =====
// Protect "Browse Books" navigation links
document.querySelectorAll('.browse-books-link').forEach(link => {
    link.addEventListener('click', (e) => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');

        if (!isLoggedIn || isLoggedIn !== 'true') {
            e.preventDefault();
            showNotification('Please login to browse books', 'error');

            // Open login popup after a short delay
            setTimeout(() => {
                wrapper.classList.add('active-popup');
            }, 500);
        }
    });
});

// Protect "Browse Collection" button
document.querySelectorAll('.btn-primary').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const isLoggedIn = localStorage.getItem('isLoggedIn');

        if (!isLoggedIn || isLoggedIn !== 'true') {
            e.preventDefault();
            showNotification('Please login to browse our collection', 'error');

            // Open login popup after a short delay
            setTimeout(() => {
                wrapper.classList.add('active-popup');
            }, 500);
        }
    });
});

console.log('📚 Library Book Recommendation System - Loaded Successfully!');
