// main.js

// Document Ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initHamburgerMenu();
    initSliders();
    initTestimonials();
    initForms();
    initAddToCart();
    
    // Initialize search if on index page
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/' || window.location.pathname === '') {
        initSearch();
    }
});

// Hamburger Menu
function initHamburgerMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function() {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('active');
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navLinks.contains(event.target)) {
                navLinks.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
}

// Hero Slider
function initSliders() {
    let currentSlideIndex = 0;
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.slide-dots .dot');
    
    if (slides.length === 0) return;
    
    // Global functions for buttons
    window.changeSlide = function(n) {
        currentSlideIndex += n;
        if (currentSlideIndex >= slides.length) currentSlideIndex = 0;
        if (currentSlideIndex < 0) currentSlideIndex = slides.length - 1;
        showSlide(currentSlideIndex);
    };
    
    window.currentSlide = function(n) {
        currentSlideIndex = n;
        showSlide(currentSlideIndex);
    };
    
    function showSlide(n) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (slides[n]) {
            slides[n].classList.add('active');
            dots[n].classList.add('active');
        }
    }
    
    // Auto slide every 5 seconds
    if (slides.length > 1) {
        setInterval(() => {
            window.changeSlide(1);
        }, 5000);
    }
}

// Testimonials Slider
function initTestimonials() {
    let currentTestimonialIndex = 0;
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.testimonials-dots .dot');
    
    if (testimonials.length === 0) return;
    
    window.currentTestimonial = function(n) {
        currentTestimonialIndex = n;
        showTestimonial(currentTestimonialIndex);
    };
    
    function showTestimonial(n) {
        if (n >= testimonials.length) currentTestimonialIndex = 0;
        if (n < 0) currentTestimonialIndex = testimonials.length - 1;
        
        testimonials.forEach(card => {
            card.classList.remove('active');
            card.style.display = 'none';
        });
        dots.forEach(dot => dot.classList.remove('active'));
        
        if (testimonials[currentTestimonialIndex]) {
            testimonials[currentTestimonialIndex].classList.add('active');
            testimonials[currentTestimonialIndex].style.display = 'block';
            dots[currentTestimonialIndex].classList.add('active');
        }
    }
    
    // Auto rotate testimonials every 5 seconds
    if (testimonials.length > 1) {
        setInterval(() => {
            currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
            showTestimonial(currentTestimonialIndex);
        }, 5000);
    }
    
    // Show first testimonial initially
    if (testimonials.length > 0) {
        showTestimonial(0);
    }
}

// Form Validation
function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validateForm(this)) {
                // Show success message
                showAlert('Forma muvaffaqiyatli jo\'natildi!', 'success');
                
                // For contact form
                if (form.id === 'contactForm') {
                    alert('Xabaringiz muvaffaqiyatli jo\'natildi! Tez orada siz bilan bog\'lanamiz.');
                }
                
                // For signup form
                if (form.id === 'signupForm') {
                    const password = form.querySelector('#password').value;
                    const confirmPassword = form.querySelector('#confirm-password').value;
                    
                    if (password !== confirmPassword) {
                        showAlert('Parollar mos kelmadi!', 'error');
                        return;
                    }
                    
                    alert('Ro\'yxatdan o\'tish muvaffaqiyatli amalga oshirildi!');
                }
                
                // For login form
                if (form.id === 'loginForm') {
                    alert('Kirish muvaffaqiyatli!');
                }
                
                // Reset form
                this.reset();
            }
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
    
    inputs.forEach(input => {
        const errorElement = input.nextElementSibling;
        
        // Remove existing error
        if (errorElement && errorElement.classList.contains('error-message')) {
            errorElement.remove();
        }
        
        // Check if empty
        if (!input.value.trim()) {
            showInputError(input, 'Bu maydon to\'ldirilishi shart');
            isValid = false;
        }
        
        // Email validation
        else if (input.type === 'email' && !isValidEmail(input.value)) {
            showInputError(input, 'Iltimos, to\'g\'ri email manzil kiriting');
            isValid = false;
        }
        
        // Password validation
        else if (input.type === 'password' && input.value.length < 6) {
            showInputError(input, 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak');
            isValid = false;
        }
        
        else {
            // Valid input
            input.style.borderColor = '';
        }
    });
    
    return isValid;
}

function showInputError(input, message) {
    input.style.borderColor = '#ef4444';
    
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.color = '#ef4444';
    errorElement.style.fontSize = '0.875rem';
    errorElement.style.marginTop = '0.25rem';
    errorElement.textContent = message;
    
    input.parentNode.insertBefore(errorElement, input.nextSibling);
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Add to Cart Functionality
function initAddToCart() {
    const addToCartButtons = document.querySelectorAll('.btn-add');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            const productCard = this.closest('.product-card');
            const productName = productCard.querySelector('h3').textContent;
            const productPrice = productCard.querySelector('.price').textContent;
            
            addToCart(productName, productPrice);
            
            // Button animation
            const originalText = this.textContent;
            this.textContent = 'Qo\'shildi!';
            this.disabled = true;
            this.style.backgroundColor = '#059669';
            
            setTimeout(() => {
                this.textContent = originalText;
                this.disabled = false;
                this.style.backgroundColor = '';
            }, 1500);
        });
    });
}

function addToCart(productName, productPrice) {
    showAlert(`"${productName}" savatchaga qo'shildi!`, 'success');
    
    // Update cart count in localStorage
    let cartCount = localStorage.getItem('cartCount') || 0;
    cartCount = parseInt(cartCount) + 1;
    localStorage.setItem('cartCount', cartCount);
    
    // Update cart count display if exists
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = 'flex';
    }
}

// Alert System
function showAlert(message, type = 'info') {
    // Remove existing alerts
    const existingAlerts = document.querySelectorAll('.custom-alert');
    existingAlerts.forEach(alert => alert.remove());
    
    // Create alert element
    const alertElement = document.createElement('div');
    alertElement.className = `custom-alert alert-${type}`;
    alertElement.innerHTML = `
        <span>${message}</span>
        <button class="alert-close">&times;</button>
    `;
    
    // Style the alert
    alertElement.style.position = 'fixed';
    alertElement.style.top = '20px';
    alertElement.style.right = '20px';
    alertElement.style.padding = '1rem 1.5rem';
    alertElement.style.borderRadius = '6px';
    alertElement.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
    alertElement.style.zIndex = '10000';
    alertElement.style.display = 'flex';
    alertElement.style.alignItems = 'center';
    alertElement.style.justifyContent = 'space-between';
    alertElement.style.gap = '1rem';
    alertElement.style.minWidth = '300px';
    alertElement.style.maxWidth = '400px';
    alertElement.style.animation = 'slideIn 0.3s ease';
    
    // Set colors based on type
    const colors = {
        success: { bg: '#d1fae5', text: '#065f46', border: '#a7f3d0' },
        error: { bg: '#fee2e2', text: '#991b1b', border: '#fecaca' },
        warning: { bg: '#fef3c7', text: '#92400e', border: '#fde68a' },
        info: { bg: '#dbeafe', text: '#1e40af', border: '#bfdbfe' }
    };
    
    const color = colors[type] || colors.info;
    alertElement.style.backgroundColor = color.bg;
    alertElement.style.color = color.text;
    alertElement.style.border = `1px solid ${color.border}`;
    
    // Close button
    const closeButton = alertElement.querySelector('.alert-close');
    closeButton.style.background = 'none';
    closeButton.style.border = 'none';
    closeButton.style.fontSize = '1.5rem';
    closeButton.style.cursor = 'pointer';
    closeButton.style.color = 'inherit';
    closeButton.style.padding = '0';
    closeButton.style.margin = '0';
    
    closeButton.addEventListener('click', () => {
        alertElement.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => alertElement.remove(), 300);
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (alertElement.parentNode) {
            alertElement.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => alertElement.remove(), 300);
        }
    }, 5000);
    
    // Add to document
    document.body.appendChild(alertElement);
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (!searchInput || !searchBtn) return;
    
    // Product database for search
    const products = [
        { 
            name: "Paracetamol", 
            category: "Ogs'izni qoldiruvchi dori", 
            price: "45,000 so'm",
            description: "Issiq va og'riq uchun",
            rating: 4.5
        },
        { 
            name: "Aspirin", 
            category: "Yurakni himoya qiluvchi", 
            price: "38,000 so'm",
            description: "Yurak-qon tomir tizimi",
            rating: 4.3
        },
        { 
            name: "Vitamin C", 
            category: "Immunitetni kuchaytiruvchi", 
            price: "52,000 so'm",
            description: "Tabiiy immunitet",
            rating: 4.8
        },
        { 
            name: "Antiseptik Dez Vosita", 
            category: "Mikrob o'ldiruvchi", 
            price: "28,000 so'm",
            description: "Qo'l va yuzalarga",
            rating: 4.7
        },
        { 
            name: "Ibuprofen", 
            category: "Yallig'lanishni kamaytiruvchi", 
            price: "41,000 so'm",
            description: "Yallig'lanishga qarshi",
            rating: 4.4
        },
        { 
            name: "Antibiotik Kursi", 
            category: "Infeksiyaga qarshi", 
            price: "78,000 so'm",
            description: "Bakterial infeksiyalar",
            rating: 4.6
        },
        { 
            name: "Ko'z Sharpasi", 
            category: "Ko'zni qo'rqitish uchun", 
            price: "35,000 so'm",
            description: "Ko'z qurishi uchun",
            rating: 4.2
        },
        { 
            name: "Tincture Travobi", 
            category: "Tabiiy rahatlantiruvchi", 
            price: "62,000 so'm",
            description: "Tabiiy o'simliklar",
            rating: 4.5
        },
        { 
            name: "Tish Sharpasi", 
            category: "Tish sog'lig'i uchun", 
            price: "24,000 so'm",
            description: "Tishlar sog'lig'i",
            rating: 4.3
        },
        { 
            name: "Multivitamin Kompleksi", 
            category: "Umum salomatlik uchun", 
            price: "95,000 so'm",
            description: "Kunlik vitaminlar",
            rating: 4.9
        }
    ];
    
    // Perform search function
    window.performSearch = function() {
        const searchTerm = searchInput.value.trim().toLowerCase();
        
        if (!searchTerm) {
            showAlert('Iltimos, qidiruv so\'zini kiriting', 'warning');
            return;
        }
        
        // Filter products
        const results = products.filter(product => 
            product.name.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
        
        // Display results
        displaySearchResults(searchTerm, results);
        
        // Scroll to results
        const resultsSection = document.getElementById('searchResultsSection');
        if (resultsSection) {
            resultsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };
    
    // Display search results
    function displaySearchResults(searchTerm, results) {
        const resultsSection = document.getElementById('searchResultsSection');
        const resultsTitle = document.getElementById('searchResultsTitle');
        const resultsGrid = document.getElementById('searchResultsGrid');
        
        if (!resultsSection || !resultsTitle || !resultsGrid) return;
        
        // Show results section
        resultsSection.style.display = 'block';
        
        // Update title
        resultsTitle.textContent = results.length > 0 
            ? `"${searchTerm}" bo'yicha ${results.length} ta natija topildi`
            : `"${searchTerm}" bo'yicha hech narsa topilmadi`;
        
        // Clear previous results
        resultsGrid.innerHTML = '';
        
        // Display results
        if (results.length > 0) {
            results.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-image">💊</div>
                    <h3>${product.name}</h3>
                    <p class="category">${product.category}</p>
                    <div class="rating">${'⭐'.repeat(Math.floor(product.rating))} (${product.rating})</div>
                    <div class="product-price">
                        <span class="price">${product.price}</span>
                        <button class="btn-add">Savatchaga</button>
                    </div>
                `;
                resultsGrid.appendChild(productCard);
            });
            
            // Re-initialize add to cart buttons for new cards
            initAddToCart();
        } else {
            resultsGrid.innerHTML = `
                <div class="no-results" style="grid-column: 1 / -1; text-align: center; padding: 3rem;">
                    <p style="font-size: 1.2rem; color: #666; margin-bottom: 1rem;">
                        "🔍 ${searchTerm}" bo'yicha hech qanday mahsulot topilmadi.
                    </p>
                    <p style="color: #666; margin-bottom: 2rem;">
                        Iltimos, boshqa qidiruv so'zini kiriting.
                    </p>
                    <button class="btn btn-primary" onclick="window.clearSearch()">
                        Barcha mahsulotlarni ko'rish
                    </button>
                </div>
            `;
        }
    }
    
    // Clear search function
    window.clearSearch = function() {
        searchInput.value = '';
        const resultsSection = document.getElementById('searchResultsSection');
        if (resultsSection) {
            resultsSection.style.display = 'none';
        }
        searchInput.focus();
    };
    
    // Event listeners
    searchBtn.addEventListener('click', window.performSearch);
    
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            window.performSearch();
        }
    });
    
    // Auto-suggestions
    searchInput.addEventListener('input', function() {
        const term = this.value.trim().toLowerCase();
        
        if (term.length < 2) {
            hideSuggestions();
            return;
        }
        
        const suggestions = products
            .filter(product => 
                product.name.toLowerCase().includes(term) ||
                product.category.toLowerCase().includes(term)
            )
            .slice(0, 5);
        
        if (suggestions.length > 0) {
            showSuggestions(suggestions);
        } else {
            hideSuggestions();
        }
    });
    
    // Show suggestions
    function showSuggestions(suggestions) {
        hideSuggestions();
        
        const suggestionsHTML = suggestions.map(product => `
            <div class="suggestion-item" onclick="selectSuggestion('${product.name}')">
                <h4>${product.name}</h4>
                <p>${product.category} • ${product.price}</p>
            </div>
        `).join('');
        
        const suggestionsDiv = document.createElement('div');
        suggestionsDiv.className = 'search-suggestions';
        suggestionsDiv.innerHTML = suggestionsHTML;
        
        searchInput.parentNode.appendChild(suggestionsDiv);
        suggestionsDiv.style.display = 'block';
    }
    
    // Hide suggestions
    function hideSuggestions() {
        const existing = document.querySelector('.search-suggestions');
        if (existing) {
            existing.remove();
        }
    }
    
    // Select suggestion
    window.selectSuggestion = function(productName) {
        searchInput.value = productName;
        hideSuggestions();
        window.performSearch();
    };
    
    // Close suggestions when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.search-box')) {
            hideSuggestions();
        }
    });
    
    // Auto-fill search from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const searchParam = urlParams.get('search');
    
    if (searchParam) {
        searchInput.value = decodeURIComponent(searchParam);
        setTimeout(() => window.performSearch(), 500);
    }
}

// Initialize when page loads
window.addEventListener('load', function() {
    // Update cart count
    const cartCount = localStorage.getItem('cartCount') || 0;
    const cartCountElement = document.querySelector('.cart-count');
    if (cartCountElement && cartCount > 0) {
        cartCountElement.textContent = cartCount;
        cartCountElement.style.display = 'flex';
    }
});