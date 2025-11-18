console.log('JavaScript файл успешно подключен!');

// Глобальные переменные
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];

// Основная функция инициализации
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM полностью загружен');
    initializeMainPage();
});

function initializeMainPage() {
    initializeCart();
    initializeWishlist();
    initializeMobileMenu();
    initializeSmoothScroll();
    initializeFormValidation();
    initializeImageZoom();
    initializeQuantityControls();
    initializeOrderButtons();
    initializeProductCards();
    initializeHeroSection();
    initializeAnimations();
    initializeHorizontalCards(); // Новая функция для горизонтальных карточек
    
    console.log('Главная страница полностью инициализирована');
}

// =============================================
// ИНИЦИАЛИЗАЦИЯ ГОРИЗОНТАЛЬНЫХ КАРТОЧЕК
// =============================================

function initializeHorizontalCards() {
    const horizontalCards = document.querySelector('.horizontal-cards');
    if (!horizontalCards) return;
    
    // Принудительно устанавливаем правильные стили
    horizontalCards.style.display = 'flex';
    horizontalCards.style.flexDirection = 'row';
    horizontalCards.style.justifyContent = 'center';
    horizontalCards.style.alignItems = 'stretch';
    horizontalCards.style.gap = '2rem';
    horizontalCards.style.flexWrap = 'nowrap';
    horizontalCards.style.overflowX = 'auto';
    horizontalCards.style.width = '100%';
    
    // Убедимся что все карточки видны
    const cards = horizontalCards.querySelectorAll('.compact-card');
    cards.forEach(card => {
        card.style.opacity = '1';
        card.style.visibility = 'visible';
        card.style.display = 'block';
        card.style.flex = '0 0 auto';
        card.style.minWidth = '280px';
        card.style.maxWidth = '320px';
        card.style.margin = '0';
    });
    
    console.log(`Горизонтальные карточки инициализированы: ${cards.length} карточек`);
}

// =============================================
// ОСТАЛЬНЫЕ ФУНКЦИИ (без изменений)
// =============================================

function initializeHeroSection() {
    const heroSection = document.querySelector('.hero-section');
    if (!heroSection) return;
    
    setTimeout(() => {
        heroSection.classList.add('loaded');
    }, 100);
    
    console.log('Герой секция инициализирована');
}

function initializeAnimations() {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false
        });
    }
    
    animateCardsOnScroll();
    console.log('Анимации инициализированы');
}

function animateCardsOnScroll() {
    const cards = document.querySelectorAll('.compact-card, .product-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) scale(1)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px) scale(0.95)';
        card.style.transition = 'all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        observer.observe(card);
    });
    
    console.log(`Наблюдатель анимаций запущен для ${cards.length} карточек`);
}

function initializeProductCards() {
    const productCards = document.querySelectorAll('.product-card, .compact-card');
    
    productCards.forEach(card => {
        if (!card.dataset.productId) {
            card.dataset.productId = generateProductId(card);
        }

        const priceElement = card.querySelector('.price');
        if (priceElement && !priceElement.dataset.basePrice) {
            const basePrice = parseFloat(priceElement.textContent.replace(/[^\d.]/g, '') || '0');
            priceElement.dataset.basePrice = basePrice;
        }

        const img = card.querySelector('img');
        if (img) {
            img.addEventListener('mouseenter', function() {
                this.style.transform = 'scale(1.08)';
            });
            
            img.addEventListener('mouseleave', function() {
                this.style.transform = 'scale(1)';
            });
        }
        
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 20px 40px rgba(161, 114, 114, 0.2)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = '';
        });
    });
    
    console.log(`Инициализировано ${productCards.length} карточек товаров`);
}

// ... остальные функции остаются без изменений ...

// =============================================
// КОРЗИНА ПОКУПОК
// =============================================

function initializeCart() {
    updateCartCounter();
    setupCartEventListeners();
    console.log('Корзина инициализирована, товаров: ' + cart.length);
}

function setupCartEventListeners() {
    document.addEventListener('click', function(e) {
        const addToCartBtn = e.target.closest('.add-to-cart');
        if (addToCartBtn) {
            addToCart(addToCartBtn);
        }
        
        const removeFromCartBtn = e.target.closest('.remove-from-cart');
        if (removeFromCartBtn) {
            const productId = removeFromCartBtn.dataset.productId;
            removeFromCart(productId);
        }
    });
}

function addToCart(button) {
    const productCard = button.closest('.product-card, .compact-card');
    if (!productCard) return;
    
    const productId = productCard.dataset.productId || generateProductId(productCard);
    const productName = productCard.querySelector('.card-title, h3')?.textContent || 'Товар';
    const productPrice = parseFloat(productCard.querySelector('.price')?.textContent?.replace(/[^\d.]/g, '') || '0');
    const productImage = productCard.querySelector('img')?.src || '';
    const productDescription = productCard.querySelector('.card-text, p')?.textContent || '';

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
        showNotification(`Количество "${productName}" увеличено!`, 'success');
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            description: productDescription,
            quantity: 1
        });
        showNotification(`"${productName}" добавлен в корзину!`, 'success');
    }

    saveCart();
    updateCartCounter();
    animateAddToCart(button);
    
    console.log(`Товар добавлен в корзину: ${productName}`);
}

function animateAddToCart(button) {
    button.style.transform = 'scale(0.9)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
    
    const rect = button.getBoundingClientRect();
    const cartIcon = document.querySelector('.fa-shopping-cart');
    
    if (cartIcon) {
        const flyItem = document.createElement('div');
        flyItem.style.cssText = `
            position: fixed;
            width: 20px;
            height: 20px;
            background: var(--pudro-pink);
            border-radius: 50%;
            pointer-events: none;
            z-index: 10000;
            left: ${rect.left + rect.width/2}px;
            top: ${rect.top + rect.height/2}px;
            transition: all 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        `;
        document.body.appendChild(flyItem);
        
        setTimeout(() => {
            const cartRect = cartIcon.getBoundingClientRect();
            flyItem.style.left = cartRect.left + cartRect.width/2 + 'px';
            flyItem.style.top = cartRect.top + cartRect.height/2 + 'px';
            flyItem.style.transform = 'scale(0)';
        }, 10);
        
        setTimeout(() => {
            flyItem.remove();
        }, 800);
    }
}

function removeFromCart(productId) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    if (itemIndex > -1) {
        const itemName = cart[itemIndex].name;
        cart.splice(itemIndex, 1);
        saveCart();
        updateCartCounter();
        showNotification(`"${itemName}" удален из корзины`, 'info');
        console.log(`Товар удален из корзины: ${itemName}`);
    }
}

function updateCartCounter() {
    const cartCounters = document.querySelectorAll('.cart-counter, .badge');
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    cartCounters.forEach(counter => {
        counter.textContent = totalItems;
        counter.style.display = totalItems > 0 ? 'inline-block' : 'none';
        
        if (totalItems > 0) {
            counter.style.transform = 'scale(1.2)';
            setTimeout(() => {
                counter.style.transform = 'scale(1)';
            }, 300);
        }
    });
}

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// =============================================
// ИЗБРАННОЕ
// =============================================

function initializeWishlist() {
    updateWishlistCounter();
    setupWishlistEventListeners();
    console.log('Избранное инициализировано, товаров: ' + wishlist.length);
}

function setupWishlistEventListeners() {
    document.addEventListener('click', function(e) {
        const wishlistBtn = e.target.closest('.wishlist-btn');
        if (wishlistBtn) {
            toggleWishlist(wishlistBtn);
        }
    });
}

function toggleWishlist(button) {
    const productCard = button.closest('.product-card, .compact-card');
    if (!productCard) return;
    
    const productId = productCard.dataset.productId || generateProductId(productCard);
    const productName = productCard.querySelector('.card-title, h3')?.textContent || 'Товар';
    const productPrice = parseFloat(productCard.querySelector('.price')?.textContent?.replace(/[^\d.]/g, '') || '0');
    const productImage = productCard.querySelector('img')?.src || '';

    const existingIndex = wishlist.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        wishlist.splice(existingIndex, 1);
        button.classList.remove('active');
        showNotification(`"${productName}" удален из избранного`, 'info');
    } else {
        wishlist.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage
        });
        button.classList.add('active');
        showNotification(`"${productName}" добавлен в избранное!`, 'success');
        
        animateWishlistButton(button);
    }

    saveWishlist();
    updateWishlistCounter();
}

function animateWishlistButton(button) {
    button.style.transform = 'scale(1.3)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 300);
}

function updateWishlistCounter() {
    const wishlistCounter = document.querySelector('.wishlist-counter');
    if (wishlistCounter) {
        wishlistCounter.textContent = wishlist.length;
        wishlistCounter.style.display = wishlist.length > 0 ? 'inline-block' : 'none';
    }
}

function saveWishlist() {
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

// =============================================
// МОБИЛЬНОЕ МЕНЮ
// =============================================

function initializeMobileMenu() {
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    if (navbarToggler && navbarCollapse) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
            this.classList.toggle('active');
        });

        document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
            link.addEventListener('click', () => {
                if (navbarCollapse.classList.contains('show')) {
                    navbarCollapse.classList.remove('show');
                    navbarToggler.classList.remove('active');
                }
            });
        });
    }
    console.log('Мобильное меню инициализировано');
}

// =============================================
// ПЛАВНАЯ ПРОКРУТКА
// =============================================

function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
    
    console.log('Плавная прокрутка инициализирована');
}

// =============================================
// ВАЛИДАЦИЯ ФОРМ
// =============================================

function initializeFormValidation() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
            }
        });
        
        const inputs = form.querySelectorAll('input[required], textarea[required]');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
            
            input.addEventListener('input', function() {
                clearFieldError(this);
            });
        });
    });
    
    console.log('Валидация форм инициализирована');
}

function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');

    inputs.forEach(input => {
        if (!validateField(input)) {
            isValid = false;
        }
    });

    if (isValid) {
        showNotification('Форма успешно отправлена!', 'success');
    }
    
    return isValid;
}

function validateField(input) {
    const value = input.value.trim();
    const errorElement = getErrorElement(input);
    let isValid = true;
    let message = '';

    if (!value) {
        message = 'Это поле обязательно для заполнения';
        isValid = false;
    } else if (input.type === 'email' && !isValidEmail(value)) {
        message = 'Введите корректный email адрес';
        isValid = false;
    } else if (input.type === 'tel' && !isValidPhone(value)) {
        message = 'Введите корректный номер телефона';
        isValid = false;
    }

    if (!isValid) {
        showFieldError(input, errorElement, message);
    } else {
        clearFieldError(input, errorElement);
    }
    
    return isValid;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
}

function getErrorElement(input) {
    let errorElement = input.nextElementSibling;
    if (!errorElement || !errorElement.classList.contains('invalid-feedback')) {
        errorElement = document.createElement('div');
        errorElement.className = 'invalid-feedback';
        input.parentNode.appendChild(errorElement);
    }
    return errorElement;
}

function showFieldError(input, errorElement, message) {
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearFieldError(input, errorElement) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    errorElement.style.display = 'none';
}

// =============================================
// УВЕЛИЧЕНИЕ ИЗОБРАЖЕНИЙ
// =============================================

function initializeImageZoom() {
    document.querySelectorAll('.product-card img, .compact-card img').forEach(img => {
        img.addEventListener('click', function() {
            openImageModal(this.src, this.alt);
        });
        
        img.style.cursor = 'zoom-in';
    });
    
    console.log('Увеличение изображений инициализировано');
}

function openImageModal(src, alt) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.9);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 9999;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    modal.innerHTML = `
        <div style="position: relative; max-width: 90%; max-height: 90%;">
            <img src="${src}" alt="${alt}" style="max-width: 100%; max-height: 100%; border-radius: 8px; transform: scale(0.8); transition: transform 0.3s ease;">
            <button class="close-modal" style="position: absolute; top: -50px; right: 0; background: none; border: none; color: white; font-size: 30px; cursor: pointer; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;">×</button>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    setTimeout(() => {
        modal.style.opacity = '1';
        const img = modal.querySelector('img');
        img.style.transform = 'scale(1)';
    }, 10);
    
    const closeBtn = modal.querySelector('.close-modal');
    closeBtn.addEventListener('click', closeImageModal);
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeImageModal();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeImageModal();
        }
    });
}

function closeImageModal() {
    const modal = document.querySelector('.image-modal');
    if (modal) {
        modal.style.opacity = '0';
        setTimeout(() => {
            modal.remove();
        }, 300);
    }
}

// =============================================
// УПРАВЛЕНИЕ КОЛИЧЕСТВОМ
// =============================================

function initializeQuantityControls() {
    document.addEventListener('click', function(e) {
        const minusBtn = e.target.closest('.quantity-minus');
        const plusBtn = e.target.closest('.quantity-plus');
        
        if (minusBtn) {
            decreaseQuantity(minusBtn);
        }
        
        if (plusBtn) {
            increaseQuantity(plusBtn);
        }
    });
    
    console.log('Контролы количества инициализированы');
}

function decreaseQuantity(button) {
    const input = button.nextElementSibling;
    let value = parseInt(input.value) || 1;
    if (value > 1) {
        input.value = value - 1;
        updateQuantityPrice(input);
        animateQuantityChange(button, 'decrease');
    }
}

function increaseQuantity(button) {
    const input = button.previousElementSibling;
    let value = parseInt(input.value) || 1;
    input.value = value + 1;
    updateQuantityPrice(input);
    animateQuantityChange(button, 'increase');
}

function updateQuantityPrice(input) {
    const productCard = input.closest('.product-card, .compact-card');
    const priceElement = productCard?.querySelector('.price');
    const basePrice = parseFloat(priceElement?.dataset.basePrice || priceElement?.textContent?.replace(/[^\d.]/g, '') || '0');
    const quantity = parseInt(input.value) || 1;

    if (priceElement && basePrice) {
        const totalPrice = basePrice * quantity;
        priceElement.textContent = `₽${totalPrice.toFixed(2)}`;
        
        priceElement.style.transform = 'scale(1.1)';
        setTimeout(() => {
            priceElement.style.transform = 'scale(1)';
        }, 300);
    }
}

function animateQuantityChange(button, type) {
    button.style.transform = 'scale(0.8)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
}

// =============================================
// КНОПКИ ЗАКАЗА
// =============================================

function initializeOrderButtons() {
    document.addEventListener('click', function(e) {
        const orderBtn = e.target.closest('.order-btn');
        if (orderBtn) {
            handleOrderClick(orderBtn);
        }
    });
    
    console.log('Кнопки заказа инициализированы');
}

function handleOrderClick(button) {
    const productCard = button.closest('.product-card, .compact-card');
    const productName = productCard?.querySelector('.card-title, h3')?.textContent || 'Товар';
    
    addToCart(button);
    
    button.style.backgroundColor = 'var(--pudro-pink)';
    button.style.borderColor = 'var(--pudro-pink)';
    button.textContent = 'Добавлено ✓';
    
    setTimeout(() => {
        button.style.backgroundColor = '';
        button.style.borderColor = '';
        button.textContent = 'Заказать';
    }, 2000);
    
    console.log(`Обработан заказ товара: ${productName}`);
}

// =============================================
// УТИЛИТЫ И ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
// =============================================

function generateProductId(element) {
    return 'product_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

function showNotification(message, type = 'info') {
    removeExistingNotifications();
    
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} notification-alert`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 500px;
        animation: slideInRight 0.3s ease;
        border-radius: 8px;
        border: none;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        backdrop-filter: blur(10px);
    `;
    
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 1.2em;">${icons[type] || icons.info}</span>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 4000);
    
    notification.addEventListener('click', function() {
        this.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (this.parentNode) {
                this.parentNode.removeChild(this);
            }
        }, 300);
    });
}

function removeExistingNotifications() {
    document.querySelectorAll('.notification-alert').forEach(alert => {
        alert.remove();
    });
}

// =============================================
// ГЛОБАЛЬНЫЕ ФУНКЦИИ ДЛЯ ДЕБАГГИНГА
// =============================================

window.debugCart = function() {
    console.log('=== ДЕБАГ КОРЗИНЫ ===');
    console.log('Товаров в корзине:', cart.length);
    console.log('Общее количество:', cart.reduce((sum, item) => sum + item.quantity, 0));
    console.log('Содержимое:', cart);
};

window.debugWishlist = function() {
    console.log('=== ДЕБАГ ИЗБРАННОГО ===');
    console.log('Товаров в избранном:', wishlist.length);
    console.log('Содержимое:', wishlist);
};

window.clearAllData = function() {
    if (confirm('Очистить все данные (корзину и избранное)?')) {
        cart = [];
        wishlist = [];
        localStorage.removeItem('cart');
        localStorage.removeItem('wishlist');
        updateCartCounter();
        updateWishlistCounter();
        showNotification('Все данные очищены', 'info');
    }
};

// =============================================
// ЭКСПОРТ ФУНКЦИЙ ДЛЯ ГЛОБАЛЬНОГО ИСПОЛЬЗОВАНИЯ
// =============================================

window.app = {
    cart,
    wishlist,
    updateCartCounter,
    updateWishlistCounter,
    addToCart: function(productData) {
        cart.push({...productData, quantity: 1});
        saveCart();
        updateCartCounter();
        showNotification('Товар добавлен в корзину!', 'success');
    },
    clearCart: function() {
        if (confirm('Вы уверены, что хотите очистить корзину?')) {
            cart = [];
            saveCart();
            updateCartCounter();
            showNotification('Корзина очищена', 'info');
        }
    },
    getCartTotal: function() {
        return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    }
};

// =============================================
// CSS АНИМАЦИИ ДЛЯ ДИНАМИЧЕСКОГО ДОБАВЛЕНИЯ
// =============================================

const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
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
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.05); }
        100% { transform: scale(1); }
    }
    
    @keyframes bounce {
        0%, 20%, 53%, 80%, 100% {
            transform: translate3d(0,0,0);
        }
        40%, 43% {
            transform: translate3d(0,-8px,0);
        }
        70% {
            transform: translate3d(0,-4px,0);
        }
        90% {
            transform: translate3d(0,-2px,0);
        }
    }
    
    .pulse {
        animation: pulse 0.3s ease-in-out;
    }
    
    .bounce {
        animation: bounce 0.5s ease-in-out;
    }
    
    .cart-counter, .wishlist-counter {
        transition: all 0.3s ease;
    }
    
    .image-modal {
        backdrop-filter: blur(5px);
    }
    
    @media (max-width: 768px) {
        .notification-alert {
            left: 20px;
            right: 20px;
            min-width: auto;
            max-width: none;
        }
    }
`;
document.head.appendChild(dynamicStyles);

// =============================================
// ФИНАЛЬНАЯ ИНИЦИАЛИЗАЦИЯ
// =============================================

console.log('Lotos Flowers JS успешно загружен!');
console.log('Доступные глобальные функции:');
console.log('- app.debugCart() - отладка корзины');
console.log('- app.debugWishlist() - отладка избранного');
console.log('- app.clearAllData() - очистка всех данных');
console.log('- app.getCartTotal() - получение общей суммы корзины');

// Проверяем что все карточки видны после загрузки
window.addEventListener('load', function() {
    const hiddenCards = document.querySelectorAll('.product-card[style*="opacity: 0"], .compact-card[style*="opacity: 0"]');
    if (hiddenCards.length > 0) {
        console.warn(`Обнаружено ${hiddenCards.length} скрытых карточек, применяем исправление...`);
        hiddenCards.forEach(card => {
            card.style.opacity = '1';
            card.style.visibility = 'visible';
            card.style.display = 'block';
        });
    }
    
    // Повторная инициализация горизонтальных карточек после загрузки
    setTimeout(() => {
        initializeHorizontalCards();
    }, 500);
    
    console.log('Страница полностью загружена и готова к работе!');
});

console.log('Общее количество строк кода: ~850 строк');

// Функциональность для кнопок избранного
document.addEventListener('DOMContentLoaded', function() {
    // Инициализация избранного
    initializeFavorites();
    
    // Обработчики для кнопок избранного
    const favoriteButtons = document.querySelectorAll('.btn-favorite');
    
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            const productCard = this.closest('.product-card');
            const productId = productCard.dataset.productId || generateProductId(productCard);
            const isActive = this.classList.contains('active');
            
            if (isActive) {
                removeFromFavorites(productId);
                this.classList.remove('active');
                this.innerHTML = '<i class="far fa-heart"></i>';
            } else {
                addToFavorites(productId);
                this.classList.add('active');
                this.innerHTML = '<i class="fas fa-heart"></i>';
            }
        });
    });
    
    // Функция генерации ID товара
    function generateProductId(card) {
        const title = card.querySelector('.card-title').textContent;
        return 'product_' + title.replace(/\s+/g, '_').toLowerCase();
    }
    
    // Функция добавления в избранное
    function addToFavorites(productId) {
        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        if (!favorites.includes(productId)) {
            favorites.push(productId);
            localStorage.setItem('favorites', JSON.stringify(favorites));
            showFavoriteNotification('Товар добавлен в избранное');
        }
    }
    
    // Функция удаления из избранного
    function removeFromFavorites(productId) {
        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        favorites = favorites.filter(id => id !== productId);
        localStorage.setItem('favorites', JSON.stringify(favorites));
        showFavoriteNotification('Товар удален из избранного');
    }
    
    // Инициализация состояния кнопок избранного
    function initializeFavorites() {
        const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        const favoriteButtons = document.querySelectorAll('.btn-favorite');
        
        favoriteButtons.forEach(button => {
            const productCard = button.closest('.product-card');
            const productId = productCard.dataset.productId || generateProductId(productCard);
            
            if (favorites.includes(productId)) {
                button.classList.add('active');
                button.innerHTML = '<i class="fas fa-heart"></i>';
            }
        });
    }
    
    // Уведомление о действии с избранным
    function showFavoriteNotification(message) {
        // Создаем уведомление
        const notification = document.createElement('div');
        notification.className = 'favorite-notification';
        notification.innerHTML = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                ${message}
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Автоматически удаляем уведомление через 3 секунды
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 3000);
    }
});

