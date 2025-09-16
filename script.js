// Data menu makanan dan minuman
const menuItems = [
    {
        id: 1,
        name: "Cheesecake Klasik",
        description: "Kue keju lembut dengan lapisan biskuit graham renyah yang dipanggang sempurna. Rasanya creamy dan tidak terlalu manis, cocok untuk pencinta dessert klasik.",
        price: 6000,
        image: "Cheesecake oreo.png",
        category: "makanan",
        servingSize: "1 slice (150g)",
        prepTime: "5 menit",
        allergens: ["Susu", "Telur", "Gandum"],
        nutrition: {
            calories: 350,
            protein: "7g",
            carbs: "30g",
            fat: "22g"
        },
        ingredients: ["Cream cheese premium", "Gula halus", "Telur ayam", "Biskuit graham", "Mentega unsalted", "Vanilla extract", "Jeruk nipis", "Oreo"]
    },
    {
        id: 2,
        name: "Dimsum Keju",
        description: "Dimsum kukus dengan isian keju premium yang meleleh di mulut, dibungkus kulit tipis yang lembut. Disajikan dengan saus spesial SMKN 69.",
        price: 10000,
        image: "Dimsum Keju.png",
        category: "makanan",
        servingSize: "6 pcs (200g)",
        prepTime: "8-10 menit",
        allergens: ["Susu", "Kedelai"],
        nutrition: {
            calories: 300,
            protein: "12g",
            carbs: "35g",
            fat: "15g"
        },
        ingredients: ["Kulit dimsum", "Keju cheddar", "Keju mozzarella", "Bawang putih", "Jahe", "Kecap manis", "Minyak wijen", "Daun bawang"]
    },
    {
        id: 3,
        name: "Es Lumut Mangga Premium",
        description: "Minuman segar yang menyegarkan dengan perpaduan mangga harum manis dan lumut pandan yang cantik. Disajikan dingin dengan susu kental manis yang creamy, cocok untuk cuaca panas Jakarta.",
        price: 6000,
        image: "Es Lumut Mangga Job Edu Fair.jpeg",
        category: "minuman",
        servingSize: "1 gelas (300ml)",
        prepTime: "3 menit",
        allergens: ["Susu"],
        nutrition: {
            calories: 200,
            protein: "1g",
            carbs: "45g",
            fat: "2g"
        },
        ingredients: ["Mangga harum manis", "Agar-agar hijau", "Sirup pandan homemade", "Susu kental manis", "Es batu", "Air mineral", "Daun pandan"]
    }
];

// Keranjang belanja
let cart = [];

// DOM Elements
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav ul');
    const cartIcon = document.querySelector('.cart-icon');
    const shoppingCart = document.getElementById('shoppingCart');
    const closeCart = document.querySelector('.close-cart');
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartTotalElement = document.getElementById('cartTotal');
    const checkoutButton = document.querySelector('.checkout-btn');
    const foodInfoModal = document.getElementById('foodInfoModal');
    const paymentModal = document.getElementById('paymentModal');
    const closeModal = document.querySelectorAll('.close-modal');
    const overlay = document.getElementById('overlay');
    const viewDetailsButtons = document.querySelectorAll('.view-details');
    const paymentOptions = document.querySelectorAll('.payment-option');
    const qrisQR = document.getElementById('qrisQR');
    const cancelPayment = document.getElementById('cancelPayment');
    const confirmPayment = document.getElementById('confirmPayment');

    // Toggle Mobile Menu
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    // Open Shopping Cart
    cartIcon.addEventListener('click', () => {
        shoppingCart.classList.add('active');
        overlay.classList.add('active');
    });

    // Close Shopping Cart
    closeCart.addEventListener('click', () => {
        shoppingCart.classList.remove('active');
        overlay.classList.remove('active');
    });


    // Tombol tambah ke keranjang
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const menuItem = button.closest('.menu-item');
            const menuId = parseInt(menuItem.dataset.id);
            addToCart(menuId);
        });
    });

    // Tombol lihat detail
    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            const menuItem = button.closest('.menu-item');
            const menuId = parseInt(menuItem.dataset.id);
            showFoodDetails(menuId);
        });
    });
    
    closeModal.forEach(close => {
        close.addEventListener('click', function() {
            foodInfoModal.style.display = 'none';
            paymentModal.style.display = 'none';
            overlay.style.display = 'none';
            // Reset payment modal
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            qrisQR.style.display = 'none';
            confirmPayment.disabled = true;
        });
    });
    
    // Form kontak
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Terima kasih! Pesan Anda telah dikirim.');
            contactForm.reset();
        });
    }
    
    // Checkout button
    if (checkoutButton) {
        checkoutButton.addEventListener('click', function() {
            if (cart.length === 0) {
                alert('Keranjang belanja Anda kosong. Silakan tambahkan item terlebih dahulu.');
                return;
            }
            paymentModal.style.display = 'block';
            overlay.style.display = 'block';
        });
    }

    // Payment options
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            this.classList.add('selected');
            const method = this.dataset.method;
            if (method === 'qris') {
                qrisQR.style.display = 'block';
            } else {
                qrisQR.style.display = 'none';
            }
            confirmPayment.disabled = false;
        });
    });

    // Cancel payment
    if (cancelPayment) {
        cancelPayment.addEventListener('click', function() {
            paymentModal.style.display = 'none';
            overlay.style.display = 'none';
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            qrisQR.style.display = 'none';
            confirmPayment.disabled = true;
        });
    }

    // Confirm payment
    if (confirmPayment) {
        confirmPayment.addEventListener('click', function() {
            const selectedMethod = document.querySelector('.payment-option.selected');
            if (!selectedMethod) return;

            const method = selectedMethod.dataset.method;
            if (method === 'cash') {
                alert('Terima kasih atas pesanan Anda! Silakan ambil pesanan di counter kantin dan bayar di tempat.');
            } else if (method === 'qris') {
                alert('Terima kasih atas pesanan Anda! Silakan scan QR code dan ambil pesanan di counter kantin.');
            }

            cart = [];
            updateCartDisplay();
            paymentModal.style.display = 'none';
            overlay.style.display = 'none';
            shoppingCart.classList.remove('active');
            paymentOptions.forEach(opt => opt.classList.remove('selected'));
            qrisQR.style.display = 'none';
            confirmPayment.disabled = true;
        });
    }

    // Initialize cart display
    updateCartDisplay();
});

// Fungsi tambah ke keranjang
function addToCart(menuId) {
    const menuItem = menuItems.find(item => item.id === menuId);
    if (!menuItem) return;

    const existingItem = cart.find(item => item.id === menuId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: menuItem.id,
            name: menuItem.name,
            price: menuItem.price,
            image: menuItem.image,
            quantity: 1
        });
    }

    updateCartDisplay();

    // Animasi tambah ke keranjang
    const cartIcon = document.querySelector('.cart-icon');
    if (cartIcon) {
        cartIcon.classList.add('bounce');
        setTimeout(() => {
            cartIcon.classList.remove('bounce');
        }, 500);
    }

    // Tampilkan notifikasi
    showNotification(`${menuItem.name} ditambahkan ke keranjang`);
}

// Fungsi update tampilan keranjang
function updateCartDisplay() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartCount = document.querySelector('.cart-count');
    const cartTotal = document.getElementById('cartTotal');
    
    // Update jumlah item di ikon keranjang
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update isi keranjang
    cartItemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Keranjang belanja Anda kosong</p>';
        cartTotal.textContent = 'Rp 0';
        return;
    }
    
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const cartItemElement = document.createElement('div');
        cartItemElement.classList.add('cart-item');
        cartItemElement.innerHTML = `
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h4 class="cart-item-name">${item.name}</h4>
                <div class="cart-item-price">Rp ${item.price.toLocaleString()}</div>
                <div class="cart-item-quantity">
                    <div class="quantity-controls">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity-value">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}" title="Hapus item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
        
        cartItemsContainer.appendChild(cartItemElement);
    });
    
    // Update total harga
    cartTotal.textContent = `Rp ${total.toLocaleString()}`;
    
    // Event listener untuk tombol quantity
    const minusButtons = document.querySelectorAll('.quantity-btn.minus');
    const plusButtons = document.querySelectorAll('.quantity-btn.plus');
    const removeButtons = document.querySelectorAll('.remove-item');
    
    minusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(button.dataset.id);
            decreaseQuantity(itemId);
        });
    });
    
    plusButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(button.dataset.id);
            increaseQuantity(itemId);
        });
    });
    
    removeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(button.dataset.id);
            removeFromCart(itemId);
        });
    });
}

// Fungsi kurangi jumlah item
function decreaseQuantity(itemId) {
    const cartItem = cart.find(item => item.id === itemId);
    if (cartItem) {
        cartItem.quantity -= 1;
        if (cartItem.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartDisplay();
        }
    }
}

// Fungsi tambah jumlah item
function increaseQuantity(itemId) {
    const cartItem = cart.find(item => item.id === itemId);
    if (cartItem) {
        cartItem.quantity += 1;
        updateCartDisplay();
    }
}

// Fungsi hapus dari keranjang
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartDisplay();
}

// Fungsi tampilkan detail makanan
function showFoodDetails(menuId) {
    const menuItem = menuItems.find(item => item.id === menuId);
    if (!menuItem) return;
    
    const foodInfoModal = document.getElementById('foodInfoModal');
    const foodDetails = document.querySelector('.food-details');
    const overlay = document.getElementById('overlay');
    
    // Buat konten modal
    foodDetails.innerHTML = `
        <div class="food-header">
            <div class="food-image">
                <img src="${menuItem.image}" alt="${menuItem.name}">
                <div class="food-category">${menuItem.category === 'makanan' ? '🍽️ Makanan' : '🥤 Minuman'}</div>
            </div>
            <div class="food-title-section">
                <h2>${menuItem.name}</h2>
                <div class="food-meta">
                    <div class="meta-item">
                        <i class="fas fa-weight"></i>
                        <span>${menuItem.servingSize}</span>
                    </div>
                    <div class="meta-item">
                        <i class="fas fa-clock"></i>
                        <span>${menuItem.prepTime}</span>
                    </div>
                </div>
                <div class="food-price">Rp ${menuItem.price.toLocaleString()}</div>
            </div>
        </div>

        <div class="food-content">
            <div class="food-description">
                <h3><i class="fas fa-info-circle"></i> Deskripsi</h3>
                <p>${menuItem.description}</p>
            </div>

            <div class="nutrition-info">
                <h3><i class="fas fa-chart-pie"></i> Informasi Gizi</h3>
                <p class="nutrition-subtitle">Per porsi ${menuItem.servingSize}</p>
                <div class="nutrition-list">
                    <div class="nutrition-item">
                        <div class="nutrition-icon">🔥</div>
                        <div class="nutrition-content">
                            <span class="nutrition-value">${menuItem.nutrition.calories}</span>
                            <span class="nutrition-label">Kalori</span>
                        </div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-icon">💪</div>
                        <div class="nutrition-content">
                            <span class="nutrition-value">${menuItem.nutrition.protein}</span>
                            <span class="nutrition-label">Protein</span>
                        </div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-icon">🌾</div>
                        <div class="nutrition-content">
                            <span class="nutrition-value">${menuItem.nutrition.carbs}</span>
                            <span class="nutrition-label">Karbohidrat</span>
                        </div>
                    </div>
                    <div class="nutrition-item">
                        <div class="nutrition-icon">🥑</div>
                        <div class="nutrition-content">
                            <span class="nutrition-value">${menuItem.nutrition.fat}</span>
                            <span class="nutrition-label">Lemak</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="ingredients">
                <h3><i class="fas fa-list-ul"></i> Bahan-bahan</h3>
                <div class="ingredients-list">
                    ${menuItem.ingredients.map(ingredient => `<div class="ingredient"><i class="fas fa-check"></i> ${ingredient}</div>`).join('')}
                </div>
            </div>

            <div class="allergens">
                <h3><i class="fas fa-exclamation-triangle"></i> Peringatan Alergen</h3>
                <div class="allergens-list">
                    ${menuItem.allergens.map(allergen => `<span class="allergen-tag">${allergen}</span>`).join('')}
                </div>
            </div>

            <div class="modal-actions">
                <button class="add-to-cart-modal" data-id="${menuItem.id}">
                    <i class="fas fa-cart-plus"></i> Tambah ke Keranjang
                </button>
                <div class="modal-price">Rp ${menuItem.price.toLocaleString()}</div>
            </div>
        </div>
    `;
    
    // Tampilkan modal
    foodInfoModal.style.display = 'block';
    overlay.style.display = 'block';
    
    // Event listener untuk tombol tambah ke keranjang di modal
    const addToCartModalBtn = foodDetails.querySelector('.add-to-cart-modal');
    if (addToCartModalBtn) {
        addToCartModalBtn.addEventListener('click', function() {
            const itemId = parseInt(addToCartModalBtn.dataset.id);
            addToCart(itemId);
            // Tutup modal setelah menambah ke keranjang
            foodInfoModal.style.display = 'none';
            overlay.style.display = 'none';
        });
    }
}

// Fungsi tampilkan notifikasi
function showNotification(message) {
    // Cek apakah sudah ada notifikasi
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Buat elemen notifikasi
    const notification = document.createElement('div');
    notification.classList.add('notification');
    notification.textContent = message;
    
    // Tambahkan ke body
    document.body.appendChild(notification);
    
    // Animasi masuk
    setTimeout(() => {
        notification.classList.add('show');
    }, 10);
    
    // Hapus setelah beberapa detik
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Animasi scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Tutup menu mobile jika terbuka
            const nav = document.querySelector('nav');
            const overlay = document.getElementById('overlay');
            if (nav.classList.contains('active')) {
                nav.classList.remove('active');
                overlay.style.display = 'none';
            }
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animasi pada scroll
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    // Animasi elemen saat scroll
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight - 100) {
            element.classList.add('animated');
        }
    });
});

// Loading Screen
window.addEventListener('load', function() {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
        }
    }, 3000);
});

// Tambahkan class untuk animasi scroll
document.addEventListener('DOMContentLoaded', function() {
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.classList.add('animate-on-scroll');
    });

    // Trigger scroll event untuk animasi elemen yang sudah terlihat
    window.dispatchEvent(new Event('scroll'));

    // Initialize search functionality
    initializeSearch();

    // Initialize promotional timer
    initializePromoTimer();

    // Initialize newsletter
    initializeNewsletter();
});

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('menuSearch');
    const clearSearch = document.getElementById('clearSearch');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    // Search input handler
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();
        filterMenuItems(searchTerm, getActiveFilter());
        toggleClearButton(searchTerm);
    });

    // Clear search handler
    clearSearch.addEventListener('click', function() {
        searchInput.value = '';
        searchInput.focus();
        filterMenuItems('', getActiveFilter());
        toggleClearButton('');
    });

    // Filter button handlers
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');

            const filter = this.dataset.filter;
            filterMenuItems(searchInput.value.toLowerCase().trim(), filter);
        });
    });

    function filterMenuItems(searchTerm, filter) {
        menuItems.forEach(item => {
            const itemName = item.querySelector('h3').textContent.toLowerCase();
            const itemDesc = item.querySelector('p').textContent.toLowerCase();
            const itemCategory = item.dataset.id <= 2 ? 'makanan' : 'minuman';

            const matchesSearch = itemName.includes(searchTerm) || itemDesc.includes(searchTerm);
            const matchesFilter = filter === 'all' || itemCategory === filter;

            if (matchesSearch && matchesFilter) {
                item.style.display = 'block';
                item.style.animation = 'fadeInUp 0.5s ease forwards';
            } else {
                item.style.display = 'none';
            }
        });
    }

    function getActiveFilter() {
        const activeButton = document.querySelector('.filter-btn.active');
        return activeButton ? activeButton.dataset.filter : 'all';
    }

    function toggleClearButton(searchTerm) {
        clearSearch.style.opacity = searchTerm ? '1' : '0';
    }
}

// Promotional Timer
function initializePromoTimer() {
    const timerItems = document.querySelectorAll('.timer-item');

    function updateTimer() {
        // This is a demo timer - in real implementation, you'd calculate from actual end time
        let hours = 23;
        let minutes = 59;
        let seconds = 45;

        const interval = setInterval(() => {
            seconds--;

            if (seconds < 0) {
                seconds = 59;
                minutes--;
            }

            if (minutes < 0) {
                minutes = 59;
                hours--;
            }

            if (hours < 0) {
                clearInterval(interval);
                // Timer ended - could show "Promo Ended" message
                return;
            }

            // Update display
            timerItems[0].querySelector('.timer-number').textContent = hours.toString().padStart(2, '0');
            timerItems[1].querySelector('.timer-number').textContent = minutes.toString().padStart(2, '0');
            timerItems[2].querySelector('.timer-number').textContent = seconds.toString().padStart(2, '0');
        }, 1000);
    }

    updateTimer();
}

// Newsletter Functionality
function initializeNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-input-wrapper');
    const newsletterInput = document.querySelector('.newsletter-input');
    const newsletterBtn = document.querySelector('.newsletter-btn');

    newsletterBtn.addEventListener('click', function() {
        const email = newsletterInput.value.trim();

        if (!email) {
            showNotification('Silakan masukkan email Anda!');
            return;
        }

        if (!isValidEmail(email)) {
            showNotification('Format email tidak valid!');
            return;
        }

        // Simulate subscription
        newsletterBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
        newsletterBtn.disabled = true;

        setTimeout(() => {
            showNotification('Terima kasih! Anda telah berhasil subscribe ke newsletter kami!');
            newsletterInput.value = '';
            newsletterBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Subscribe';
            newsletterBtn.disabled = false;
        }, 2000);
    });

    newsletterInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            newsletterBtn.click();
        }
    });

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
}

// Enhanced Scroll Animations
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const header = document.querySelector('header');

    // Header scroll effect
    if (scrolled > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    // Animate elements on scroll
    const animateElements = document.querySelectorAll('.animate-on-scroll');
    animateElements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (elementPosition < windowHeight - 100) {
            element.classList.add('animated');
        }
    });

    // Parallax effect for background (subtle)
    const parallaxElements = document.querySelectorAll('.parallax-scroll');
    parallaxElements.forEach((element, index) => {
        const speed = (index + 1) * 0.1;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

