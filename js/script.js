/**
 * Kopi Kenangan Senja - Main JavaScript
 * Handles cart, menu rendering, checkout flow, video modal, and interactions
 */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Feather Icons
    feather.replace();

    // Data: Menu Items (All products from img/product/)
    const menuItems = [
        // Coffee
        {
            id: 1,
            name: "Espresso Gayo",
            category: "coffee",
            price: 25000,
            oldPrice: 30000,
            image: "img/product/americano.jpg",
            rating: 4.9,
            badge: "Best Seller",
            description: "Espresso premium dari biji kopi Gayo Aceh dengan cita rasa chocolatey dan earthy yang kuat.",
            isBestSeller: true,
            rank: 1
        },
        {
            id: 2,
            name: "Cappuccino Toraja",
            category: "coffee",
            price: 32000,
            image: "img/product/cappuccino.jpg",
            rating: 4.8,
            description: "Perpaduan sempurna antara espresso Toraja, susu steamed, dan foam yang lembut.",
            isBestSeller: true,
            rank: 2
        },
        {
            id: 3,
            name: "Kopi Susu Kintamani",
            category: "coffee",
            price: 28000,
            image: "img/product/latte.jpg",
            rating: 4.7,
            badge: "New",
            description: "Kopi susu klasik dengan biji kopi Kintamani Bali yang memiliki notes jeruk dan rempah.",
            isBestSeller: true,
            rank: 3
        },
        {
            id: 4,
            name: "V60 Pour Over",
            category: "coffee",
            price: 35000,
            image: "img/product/affogato.jpg",
            rating: 4.9,
            description: "Manual brew method yang menghasilkan kopi bersih dengan kompleksitas rasa tinggi.",
            isBestSeller: false
        },
        {
            id: 5,
            name: "Espresso Single",
            category: "coffee",
            price: 22000,
            image: "img/product/espresso.jpg",
            rating: 4.6,
            description: "Espresso murni dengan crema yang sempurna, cocok untuk pecinta kopi sejati.",
            isBestSeller: false
        },
        {
            id: 6,
            name: "Mocha Latte",
            category: "coffee",
            price: 34000,
            image: "img/product/mocha.jpg",
            rating: 4.8,
            description: "Perpaduan espresso, coklat premium, dan susu steamed yang creamy.",
            isBestSeller: false
        },
        
        // Non-Coffee
        {
            id: 7,
            name: "Matcha Latte",
            category: "non-coffee",
            price: 30000,
            image: "img/product/latte.jpg",
            rating: 4.7,
            description: "Matcha premium Jepang dengan susu segar yang creamy dan lembut.",
            isBestSeller: false
        },
        {
            id: 8,
            name: "Chocolate Fudge",
            category: "non-coffee",
            price: 32000,
            image: "img/product/mocha.jpg",
            rating: 4.8,
            description: "Minuman coklat kaya dengan fudge coklat Belgian yang melted.",
            isBestSeller: false
        },
        {
            id: 9,
            name: "Red Velvet Frappe",
            category: "non-coffee",
            price: 35000,
            image: "img/product/affogato.jpg",
            rating: 4.6,
            badge: "New",
            description: "Blended red velvet dengan cream cheese foam di atasnya.",
            isBestSeller: false
        },
        
        // Signature
        {
            id: 10,
            name: "Kenangan Senja",
            category: "signature",
            price: 38000,
            image: "img/product/splash.svg",
            rating: 5.0,
            badge: "Signature",
            description: "Menu signature kami dengan campuran espresso, gula aren, dan susu kelapa.",
            isBestSeller: true,
            rank: 4
        },
        {
            id: 11,
            name: "Sunset Cold Brew",
            category: "signature",
            price: 36000,
            image: "img/product/affogato.jpg",
            rating: 4.9,
            description: "Cold brew dengan sentuhan orange peel dan madu lokal.",
            isBestSeller: false
        },
        {
            id: 12,
            name: "Golden Hour Latte",
            category: "signature",
            price: 40000,
            image: "img/product/latte.jpg",
            rating: 4.8,
            badge: "Premium",
            description: "Latte dengan turmeric dan ginger yang menyehatkan.",
            isBestSeller: false
        },
        
        // Pastry
        {
            id: 13,
            name: "Croissant Almond",
            category: "pastry",
            price: 22000,
            image: "img/product/croissant.jpg",
            rating: 4.6,
            description: "Pastry buttery dengan taburan almond panggang, cocok untuk teman ngopi.",
            isBestSeller: true,
            rank: 5
        },
        {
            id: 14,
            name: "Pain au Chocolat",
            category: "pastry",
            price: 25000,
            image: "img/product/croissant.jpg",
            rating: 4.7,
            description: "Croissant dengan isian coklat dark premium yang melted.",
            isBestSeller: false
        },
        {
            id: 15,
            name: "Danish Blueberry",
            category: "pastry",
            price: 24000,
            image: "img/product/cheese-cake.jpg",
            rating: 4.5,
            description: "Pastry flaky dengan filling blueberry compote homemade.",
            isBestSeller: false
        },
        
        // Cake
        {
            id: 16,
            name: "Cheesecake Blueberry",
            category: "cake",
            price: 38000,
            image: "img/product/cheese-cake.jpg",
            rating: 4.7,
            description: "Cheesecake lembut dengan topping blueberry segar dan saus berry.",
            isBestSeller: false
        },
        {
            id: 17,
            name: "Tiramisu Classic",
            category: "cake",
            price: 42000,
            image: "img/product/affogato.jpg",
            rating: 4.9,
            description: "Dessert Italia klasik dengan espresso dan mascarpone cheese.",
            isBestSeller: false
        },
        {
            id: 18,
            name: "Chocolate Lava",
            category: "cake",
            price: 40000,
            image: "img/product/mocha.jpg",
            rating: 4.8,
            description: "Kue coklat dengan center yang melted, disajikan dengan vanilla ice cream.",
            isBestSeller: false
        },
        
        // Heavy Meal
        {
            id: 19,
            name: "Smoked Beef Sandwich",
            category: "heavy",
            price: 45000,
            image: "img/product/sandwich.jpg",
            rating: 4.6,
            description: "Sandwich dengan smoked beef, keju, dan sayuran segar.",
            isBestSeller: false
        },
        {
            id: 20,
            name: "Chicken Pie",
            category: "heavy",
            price: 38000,
            image: "img/product/pie-apel.jpg",
            rating: 4.5,
            description: "Pastry dengan isian ayam creamy dan jamur.",
            isBestSeller: false
        },
        {
            id: 21,
            name: "Tentang Kami Bowl",
            category: "heavy",
            price: 52000,
            image: "img/product/tentang-kami.jpg",
            rating: 4.7,
            description: "Rice bowl dengan ayam teriyaki, edamame, dan telur onsen.",
            isBestSeller: false
        },
        
        // Coffee Beans
        {
            id: 22,
            name: "Gayo Honey 250g",
            category: "beans",
            price: 85000,
            oldPrice: 100000,
            image: "img/product/coffee-beans-1.jpg",
            rating: 5.0,
            badge: "Promo",
            description: "Biji kopi Arabika Gayo grade 1, proses honey, roasted medium.",
            isBestSeller: true,
            rank: 6
        },
        {
            id: 23,
            name: "Toraja Sapan 250g",
            category: "beans",
            price: 90000,
            image: "img/product/coffee-beans-2.jpg",
            rating: 4.9,
            description: "Single origin Toraja dengan notes caramel dan fruity.",
            isBestSeller: false
        },
        {
            id: 24,
            name: "Kintamani Natural 250g",
            category: "beans",
            price: 88000,
            image: "img/product/coffee-beans-3.jpg",
            rating: 4.8,
            description: "Biji kopi Bali dengan proses natural, notes jeruk dan coklat.",
            isBestSeller: false
        },
        {
            id: 25,
            name: "House Blend 500g",
            category: "beans",
            price: 120000,
            image: "img/product/coffee-beans-4.jpg",
            rating: 4.7,
            badge: "Best Value",
            description: "Campuran kopi dari berbagai daerah di Indonesia, roasted dark.",
            isBestSeller: false
        },
        
        // Equipment
        {
            id: 26,
            name: "V60 Dripper Set",
            category: "equipment",
            price: 250000,
            image: "img/product/header-bg.jpg",
            rating: 4.9,
            description: "Set dripper V60 dengan server dan filter paper.",
            isBestSeller: false
        },
        {
            id: 27,
            name: "French Press 350ml",
            category: "equipment",
            price: 180000,
            image: "img/product/header-bg.svg",
            rating: 4.6,
            description: "French press kaca dengan filter stainless steel.",
            isBestSeller: false
        },
        {
            id: 28,
            name: "Coffee Grinder Manual",
            category: "equipment",
            price: 350000,
            image: "img/product/coffee-beans.svg",
            rating: 4.8,
            description: "Grinder manual dengan burr keramik, portable.",
            isBestSeller: false
        }
    ];

    // Data: Products for Slider
    const products = [
        { id: 101, name: "Gayo Honey Process", price: 95000, tag: "Single Origin", image: "img/product/coffee-beans-1.jpg" },
        { id: 102, name: "Toraja Sapan", price: 90000, tag: "Premium", image: "img/product/coffee-beans-2.jpg" },
        { id: 103, name: "Kintamani Natural", price: 88000, tag: "Fruity", image: "img/product/coffee-beans-3.jpg" },
        { id: 104, name: "Flores Bajawa", price: 92000, tag: "Limited", image: "img/product/coffee-beans-4.jpg" },
        { id: 105, name: "Papua Wamena", price: 110000, tag: "Rare", image: "img/product/coffee-beans-1.jpg" }
    ];

    // State
    let cart = [];
    let currentFilter = 'all';
    let checkoutStep = 1;

    // DOM Elements
    const loadingScreen = document.getElementById('loading-screen');
    const navbar = document.getElementById('navbar');
    const menuGrid = document.getElementById('menu-grid');
    const bestSellerGrid = document.getElementById('best-seller-grid');
    const productsSlider = document.getElementById('products-slider');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartCount = document.getElementById('cart-count');
    const cartFooter = document.getElementById('cart-footer');
    const overlay = document.getElementById('overlay');
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    const checkoutModal = document.getElementById('checkout-modal');
    const videoModal = document.getElementById('video-modal');
    const videoIframe = document.getElementById('video-iframe');
    const toastContainer = document.getElementById('toast-container');
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');

    // ==================== Initialization ====================

    // Remove loading screen
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 1500);

    // Render Best Seller
    renderBestSellers();
    
    // Render Menu
    renderMenu(menuItems);
    
    // Render Products Slider
    renderProducts();

    // ==================== Event Listeners ====================

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Back to top button
        const backToTop = document.getElementById('back-to-top');
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    // Mobile Menu Toggle
    document.getElementById('menu-toggle').addEventListener('click', () => {
        document.getElementById('navbar-nav').classList.toggle('active');
    });

    // Mobile Dropdown Toggle
    document.querySelectorAll('.dropdown-toggle').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                toggle.parentElement.classList.toggle('active');
            }
        });
    });

    // Search Toggle
    document.getElementById('search-toggle').addEventListener('click', () => {
        document.getElementById('search-overlay').classList.add('active');
        searchInput.focus();
    });

    document.getElementById('search-close').addEventListener('click', () => {
        document.getElementById('search-overlay').classList.remove('active');
    });

    // Search Functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        if (query.length < 2) {
            searchResults.innerHTML = '';
            return;
        }
        
        const filtered = menuItems.filter(item => 
            item.name.toLowerCase().includes(query) || 
            item.description.toLowerCase().includes(query)
        );
        
        if (filtered.length === 0) {
            searchResults.innerHTML = '<div class="search-empty">Tidak ada hasil ditemukan</div>';
        } else {
            searchResults.innerHTML = filtered.map(item => `
                <div class="search-item" onclick="openProductModal(${item.id}); document.getElementById('search-overlay').classList.remove('active');">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p>${formatPrice(item.price)}</p>
                    </div>
                </div>
            `).join('');
        }
    });

    // Video Modal
    document.getElementById('play-video-btn').addEventListener('click', () => {
        // YouTube video about coffee e-commerce
        videoIframe.src = "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1";
        videoModal.classList.add('active');
        overlay.classList.add('active');
    });

    document.getElementById('video-close').addEventListener('click', closeVideoModal);

    // Cart Toggle
    document.getElementById('cart-toggle').addEventListener('click', openCart);
    document.getElementById('close-cart').addEventListener('click', closeCart);
    overlay.addEventListener('click', () => {
        closeCart();
        closeModals();
        closeVideoModal();
    });

    // Filter Tabs
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            
            const filtered = currentFilter === 'all' 
                ? menuItems 
                : menuItems.filter(item => item.category === currentFilter);
            
            // Animate out
            menuGrid.style.opacity = '0';
            setTimeout(() => {
                renderMenu(filtered);
                menuGrid.style.opacity = '1';
            }, 300);
        });
    });

    // About Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.dataset.tab;
            
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Checkout Flow
    document.getElementById('checkout-btn').addEventListener('click', () => {
        closeCart();
        openCheckout();
    });

    document.getElementById('checkout-close').addEventListener('click', closeModals);
    document.getElementById('modal-close').addEventListener('click', closeModals);

    // Checkout Steps
    document.getElementById('next-step').addEventListener('click', () => {
        if (checkoutStep < 3) {
            checkoutStep++;
            updateCheckoutStep();
        } else {
            // Finish checkout
            closeModals();
            showToast('Pesanan berhasil dibuat!', 'success');
            cart = [];
            updateCartUI();
            checkoutStep = 1;
            updateCheckoutStep();
        }
    });

    document.getElementById('prev-step').addEventListener('click', () => {
        if (checkoutStep > 1) {
            checkoutStep--;
            updateCheckoutStep();
        }
    });

    // Promo Code
    document.getElementById('apply-promo').addEventListener('click', () => {
        const input = document.getElementById('promo-input');
        if (input.value.toUpperCase() === 'SENJA20') {
            showToast('Kode promo berhasil! Diskon 20%', 'success');
            calculateTotals(0.2);
        } else {
            showToast('Kode promo tidak valid', 'error');
        }
    });

    // Contact Form
    document.getElementById('contact-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Pesan berhasil dikirim!', 'success');
        e.target.reset();
    });

    // Newsletter
    document.getElementById('newsletter-form').addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Terima kasih telah berlangganan!', 'success');
        e.target.reset();
    });

    // Back to Top
    document.getElementById('back-to-top').addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Stat Counter Animation
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.stat-number').forEach(stat => {
        observer.observe(stat);
    });

    // ==================== Functions ====================

    function renderBestSellers() {
        const bestSellers = menuItems.filter(item => item.isBestSeller).sort((a, b) => a.rank - b.rank).slice(0, 4);
        
        bestSellerGrid.innerHTML = bestSellers.map((item, index) => `
            <div class="best-seller-card">
                <span class="best-seller-badge">Best Seller</span>
                <span class="best-seller-rank">#${item.rank}</span>
                <div class="best-seller-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                </div>
                <div class="best-seller-content">
                    <h3 class="best-seller-title">${item.name}</h3>
                    <div class="best-seller-price">${formatPrice(item.price)}</div>
                    <div class="best-seller-actions">
                        <button class="btn-primary" onclick="addToCart(${item.id})">
                            <i data-feather="shopping-bag"></i>
                            <span>Add</span>
                        </button>
                        <button class="btn-secondary" onclick="openProductModal(${item.id})">
                            <i data-feather="eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        feather.replace();
    }

    function renderMenu(items) {
        menuGrid.innerHTML = items.map(item => `
            <div class="menu-card" data-category="${item.category}">
                <div class="menu-card-image">
                    <img src="${item.image}" alt="${item.name}" loading="lazy">
                    ${item.badge ? `<span class="menu-card-badge">${item.badge}</span>` : ''}
                    <div class="menu-card-actions">
                        <button class="action-btn" onclick="openProductModal(${item.id})" title="Lihat Detail">
                            <i data-feather="eye"></i>
                        </button>
                        <button class="action-btn" onclick="addToCart(${item.id})" title="Tambah ke Keranjang">
                            <i data-feather="shopping-bag"></i>
                        </button>
                    </div>
                </div>
                <div class="menu-card-content">
                    <div class="menu-card-meta">
                        <span class="menu-card-category">${getCategoryName(item.category)}</span>
                        <div class="menu-card-rating">
                            <i data-feather="star" class="filled"></i>
                            <span>${item.rating}</span>
                        </div>
                    </div>
                    <h3 class="menu-card-title">${item.name}</h3>
                    <p class="menu-card-desc">${item.description}</p>
                    <div class="menu-card-footer">
                        <div class="menu-card-price">
                            <span class="price-current">${formatPrice(item.price)}</span>
                            ${item.oldPrice ? `<span class="price-old">${formatPrice(item.oldPrice)}</span>` : ''}
                        </div>
                        <button class="btn-add-cart" onclick="addToCart(${item.id})">
                            <i data-feather="plus"></i>
                            <span>Add</span>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        feather.replace();
    }

    function getCategoryName(category) {
        const names = {
            'coffee': 'Kopi',
            'non-coffee': 'Non-Kopi',
            'signature': 'Signature',
            'pastry': 'Pastry',
            'cake': 'Cake',
            'heavy': 'Heavy Meal',
            'beans': 'Biji Kopi',
            'equipment': 'Equipment'
        };
        return names[category] || category;
    }

    function renderProducts() {
        productsSlider.innerHTML = products.map(product => `
            <div class="product-slide">
                <div class="product-slide-image">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                </div>
                <div class="product-slide-content">
                    <span class="product-slide-tag">${product.tag}</span>
                    <h3 class="product-slide-title">${product.name}</h3>
                    <p class="product-slide-price">${formatPrice(product.price)}</p>
                </div>
            </div>
        `).join('');

        // Slider Controls
        let scrollAmount = 0;
        const slideWidth = 316;

        document.getElementById('slider-next').addEventListener('click', () => {
            productsSlider.scrollBy({ left: slideWidth, behavior: 'smooth' });
        });

        document.getElementById('slider-prev').addEventListener('click', () => {
            productsSlider.scrollBy({ left: -slideWidth, behavior: 'smooth' });
        });
    }

    // Expose to global scope for onclick handlers
    window.addToCart = function(id) {
        const item = menuItems.find(i => i.id === id);
        const existingItem = cart.find(i => i.id === id);
        
        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({ ...item, quantity: 1 });
        }
        
        updateCartUI();
        showToast(`${item.name} ditambahkan ke keranjang`, 'success');
        
        // Animate cart icon
        const cartBtn = document.querySelector('.cart-btn');
        cartBtn.style.transform = 'scale(1.2)';
        setTimeout(() => cartBtn.style.transform = 'scale(1)', 200);
    };

    window.removeFromCart = function(id) {
        cart = cart.filter(item => item.id !== id);
        updateCartUI();
    };

    window.updateQuantity = function(id, change) {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                removeFromCart(id);
            } else {
                updateCartUI();
            }
        }
    };

    window.openProductModal = function(id) {
        const item = menuItems.find(i => i.id === id);
        if (!item) return;

        modalBody.innerHTML = `
            <div class="modal-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="modal-details">
                <span class="modal-category">${getCategoryName(item.category)}</span>
                <h2 class="modal-title">${item.name}</h2>
                <div class="modal-rating">
                    <div class="stars">
                        ${Array(5).fill(0).map((_, i) => 
                            `<i data-feather="star" class="${i < Math.floor(item.rating) ? 'filled' : ''}"></i>`
                        ).join('')}
                    </div>
                    <span>(${item.rating} / 5.0)</span>
                </div>
                <div class="modal-price">${formatPrice(item.price)}</div>
                <p class="modal-desc">${item.description}</p>
                
                <div class="modal-options">
                    <div class="option-group">
                        <label>Ukuran</label>
                        <div class="option-buttons">
                            <button class="option-btn active">Regular</button>
                            <button class="option-btn">Large</button>
                        </div>
                    </div>
                </div>

                <div class="quantity-selector">
                    <label>Jumlah</label>
                    <div class="qty-wrapper">
                        <button onclick="this.nextElementSibling.innerText = Math.max(1, parseInt(this.nextElementSibling.innerText) - 1)">-</button>
                        <span>1</span>
                        <button onclick="this.previousElementSibling.innerText = parseInt(this.previousElementSibling.innerText) + 1">+</button>
                    </div>
                </div>

                <div class="modal-actions">
                    <button class="btn-primary" onclick="addToCart(${item.id}); closeModals();">
                        <i data-feather="shopping-bag"></i>
                        <span>Tambah ke Keranjang</span>
                    </button>
                    <button class="btn-secondary" onclick="closeModals()">
                        <span>Tutup</span>
                    </button>
                </div>
            </div>
        `;
        
        modal.classList.add('active');
        overlay.classList.add('active');
        feather.replace();
    };

    window.closeModals = function() {
        modal.classList.remove('active');
        checkoutModal.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    window.closeVideoModal = function() {
        videoModal.classList.remove('active');
        overlay.classList.remove('active');
        videoIframe.src = '';
    };

    window.openCart = function() {
        cartSidebar.classList.add('active');
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.closeCart = function() {
        cartSidebar.classList.remove('active');
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    };

    window.openCheckout = function() {
        if (cart.length === 0) {
            showToast('Keranjang masih kosong!', 'error');
            return;
        }
        checkoutModal.classList.add('active');
        overlay.classList.add('active');
        updateCheckoutSummary();
    };

    window.filterFromNav = function(category) {
        // Scroll to menu section
        document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
        
        // Update filter buttons
        setTimeout(() => {
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.classList.remove('active');
                if (btn.dataset.filter === category) {
                    btn.classList.add('active');
                }
            });
            
            // Filter items
            currentFilter = category;
            const filtered = menuItems.filter(item => item.category === category);
            
            menuGrid.style.opacity = '0';
            setTimeout(() => {
                renderMenu(filtered);
                menuGrid.style.opacity = '1';
            }, 300);
        }, 500);
    };

    function updateCartUI() {
        // Update cart count
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        
        // Update cart items
        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `
                <div class="empty-cart">
                    <i data-feather="shopping-bag"></i>
                    <p>Keranjang masih kosong</p>
                    <span>Yuk, jelajahi menu kami!</span>
                </div>
            `;
            cartFooter.style.display = 'none';
        } else {
            cartItemsContainer.innerHTML = cart.map(item => `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-details">
                        <h4>${item.name}</h4>
                        <p>${formatPrice(item.price)}</p>
                        <div class="cart-item-actions">
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            <button class="remove-btn" onclick="removeFromCart(${item.id})">
                                <i data-feather="trash-2"></i>
                            </button>
                        </div>
                    </div>
                </div>
            `).join('');
            cartFooter.style.display = 'block';
            calculateTotals();
        }
        
        feather.replace();
    }

    function calculateTotals(discountRate = 0) {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const tax = subtotal * 0.1;
        const shipping = subtotal > 100000 ? 0 : 15000;
        const discount = subtotal * discountRate;
        const total = subtotal + tax + shipping - discount;
        
        document.getElementById('cart-subtotal').textContent = formatPrice(subtotal);
        document.getElementById('cart-tax').textContent = formatPrice(tax);
        document.getElementById('cart-shipping').textContent = shipping === 0 ? 'GRATIS' : formatPrice(shipping);
        document.getElementById('cart-total').textContent = formatPrice(total);
        
        if (discount > 0) {
            document.getElementById('discount-row').style.display = 'flex';
            document.getElementById('cart-discount').textContent = '-' + formatPrice(discount);
        } else {
            document.getElementById('discount-row').style.display = 'none';
        }
    }

    function updateCheckoutStep() {
        // Update steps UI
        document.querySelectorAll('.step').forEach((step, index) => {
            const stepNum = index + 1;
            step.classList.remove('active', 'completed');
            
            if (stepNum === checkoutStep) {
                step.classList.add('active');
            } else if (stepNum < checkoutStep) {
                step.classList.add('completed');
            }
        });
        
        // Show/hide step content
        document.querySelectorAll('.checkout-step-content').forEach(content => {
            content.classList.remove('active');
            if (parseInt(content.dataset.stepContent) === checkoutStep) {
                content.classList.add('active');
            }
        });
        
        // Update buttons
        const prevBtn = document.getElementById('prev-step');
        const nextBtn = document.getElementById('next-step');
        
        prevBtn.style.display = checkoutStep === 1 ? 'none' : 'block';
        
        if (checkoutStep === 3) {
            nextBtn.innerHTML = '<span>Selesai</span><i data-feather="check"></i>';
            // Generate order ID
            document.getElementById('order-id').textContent = '#KS' + Date.now().toString().slice(-8);
        } else {
            nextBtn.innerHTML = '<span>Lanjutkan</span><i data-feather="arrow-right"></i>';
        }
        
        feather.replace();
    }

    function updateCheckoutSummary() {
        const list = document.getElementById('checkout-summary-list');
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        list.innerHTML = cart.map(item => `
            <div class="summary-item-checkout">
                <span>${item.name} x${item.quantity}</span>
                <span>${formatPrice(item.price * item.quantity)}</span>
            </div>
        `).join('');
        
        document.getElementById('checkout-final-total').textContent = formatPrice(total);
    }

    function formatPrice(price) {
        return 'IDR ' + price.toLocaleString('id-ID');
    }

    function showToast(message, type = 'info') {
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const icons = {
            success: 'check-circle',
            error: 'x-circle',
            warning: 'alert-circle',
            info: 'info'
        };
        
        toast.innerHTML = `
            <div class="toast-icon">
                <i data-feather="${icons[type]}"></i>
            </div>
            <div class="toast-content">
                <div class="toast-title">${type === 'success' ? 'Berhasil!' : type === 'error' ? 'Error!' : 'Info'}</div>
                <div class="toast-message">${message}</div>
            </div>
            <button class="toast-close" onclick="this.parentElement.remove()">
                <i data-feather="x"></i>
            </button>
        `;
        
        toastContainer.appendChild(toast);
        feather.replace();
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target.toLocaleString();
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current).toLocaleString();
            }
        }, 30);
    }

    // Initialize Feather icons again after all dynamic content
    feather.replace();
});