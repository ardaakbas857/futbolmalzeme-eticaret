/* =========================================================
   FOOTZONE E-COMMERCE JAVASCRIPT
========================================================= */

const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=85";

/* =========================================================
   PRODUCT DATABASE
========================================================= */

const products = [
    {
        id: 1,
        name: "Nike Mercurial Vapor 16 Elite FG",
        brand: "Nike",
        category: "Krampon",
        price: 7499,
        oldPrice: 8999,
        rating: 4.9,
        reviews: 128,
        badge: "Çok Satan",
        sale: true,
        newest: true,
        image: "https://images.unsplash.com/photo-1511886929837-354d827aae26?auto=format&fit=crop&w=900&q=85",
        description: "Maksimum hız ve top kontrolü için tasarlanan profesyonel seviye futbol kramponu."
    },
    {
        id: 2,
        name: "Adidas Predator Elite FG",
        brand: "Adidas",
        category: "Krampon",
        price: 6799,
        oldPrice: 7999,
        rating: 4.8,
        reviews: 96,
        badge: "Yeni",
        sale: true,
        newest: true,
        image: "https://images.unsplash.com/photo-1553778263-73a83bab9b0c?auto=format&fit=crop&w=900&q=85",
        description: "Rakip savunmasını açmak ve maksimum vuruş hakimiyeti sağlamak için geliştirilmiştir."
    },
    {
        id: 3,
        name: "Puma Future Ultimate",
        brand: "Puma",
        category: "Krampon",
        price: 5299,
        oldPrice: null,
        rating: 4.7,
        reviews: 74,
        badge: "Yeni",
        sale: false,
        newest: true,
        image: "https://images.unsplash.com/photo-1597045566677-8cf032ed6634?auto=format&fit=crop&w=900&q=85",
        description: "Ayağa uyum sağlayan yapısıyla çevik hareketler için geliştirilmiş premium krampon."
    },
    {
        id: 4,
        name: "Nike FC Barcelona Home Jersey",
        brand: "Nike",
        category: "Forma",
        price: 2999,
        oldPrice: 3499,
        rating: 4.9,
        reviews: 233,
        badge: "Çok Satan",
        sale: true,
        newest: false,
        image: "https://images.unsplash.com/photo-1580087433295-1cf997b7c1cb?auto=format&fit=crop&w=900&q=85",
        description: "Sezonun ikonik futbol forması. Hafif, nefes alabilir ve performans odaklı kumaş."
    },
    {
        id: 5,
        name: "Adidas Real Madrid Home Jersey",
        brand: "Adidas",
        category: "Forma",
        price: 2899,
        oldPrice: 3399,
        rating: 4.8,
        reviews: 188,
        badge: "%15 İndirim",
        sale: true,
        newest: true,
        image: "https://images.unsplash.com/photo-1526232761682-d26e03ac148e?auto=format&fit=crop&w=900&q=85",
        description: "Kulüp ruhunu sahaya taşıyan modern tasarımlı performans forması."
    },
    {
        id: 6,
        name: "Puma AC Milan 24/25 Jersey",
        brand: "Puma",
        category: "Forma",
        price: 2499,
        oldPrice: null,
        rating: 4.7,
        reviews: 94,
        badge: "Yeni",
        sale: false,
        newest: true,
        image: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=900&q=85",
        description: "Günlük kullanım ve maç performansı için üretilmiş AC Milan forması."
    },
    {
        id: 7,
        name: "Adidas Finale League Football",
        brand: "Adidas",
        category: "Top",
        price: 1799,
        oldPrice: 2199,
        rating: 4.8,
        reviews: 112,
        badge: "Popüler",
        sale: true,
        newest: false,
        image: "https://images.unsplash.com/photo-1614632537190-23e4146777db?auto=format&fit=crop&w=900&q=85",
        description: "Antrenman ve maçlar için dayanıklı dış yüzeye sahip kaliteli futbol topu."
    },
    {
        id: 8,
        name: "Nike Academy Pro Football",
        brand: "Nike",
        category: "Top",
        price: 1399,
        oldPrice: null,
        rating: 4.6,
        reviews: 67,
        badge: null,
        sale: false,
        newest: true,
        image: "https://images.unsplash.com/photo-1552318965-6e6be7484b42?auto=format&fit=crop&w=900&q=85",
        description: "Yüksek dayanıklılık ve dengeli uçuş için tasarlanmış antrenman futbol topu."
    },
    {
        id: 9,
        name: "Uhlsport Absolutgrip Goalkeeper Gloves",
        brand: "Uhlsport",
        category: "Eldiven",
        price: 3199,
        oldPrice: 3799,
        rating: 4.9,
        reviews: 82,
        badge: "Profesyonel",
        sale: true,
        newest: false,
        image: "https://images.unsplash.com/photo-1551958219-acbc608c6377?auto=format&fit=crop&w=900&q=85",
        description: "Profesyonel kaleciler için üstün kavrama sağlayan premium kaleci eldiveni."
    },
    {
        id: 10,
        name: "Adidas Predator Match Gloves",
        brand: "Adidas",
        category: "Eldiven",
        price: 1899,
        oldPrice: null,
        rating: 4.7,
        reviews: 49,
        badge: null,
        sale: false,
        newest: true,
        image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=900&q=85",
        description: "Antrenman ve amatör maçlar için dayanıklı kaleci eldiveni."
    },
    {
        id: 11,
        name: "Nike Strike Dri-FIT Football Shorts",
        brand: "Nike",
        category: "Şort",
        price: 1199,
        oldPrice: 1499,
        rating: 4.6,
        reviews: 71,
        badge: "İndirim",
        sale: true,
        newest: false,
        image: "https://images.unsplash.com/photo-1560272564-c83b66b1ad12?auto=format&fit=crop&w=900&q=85",
        description: "Ter tutmayan kumaşı ile antrenman boyunca rahatlık sağlayan futbol şortu."
    },
    {
        id: 12,
        name: "Adidas Tiro Training Tracksuit",
        brand: "Adidas",
        category: "Eşofman",
        price: 2499,
        oldPrice: 2999,
        rating: 4.7,
        reviews: 38,
        badge: "Yeni",
        sale: true,
        newest: true,
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=85",
        description: "Antrenman öncesi ve sonrası kullanım için tasarlanmış modern futbol eşofmanı."
    }
];


/* =========================================================
   STATE
========================================================= */

let cart = JSON.parse(localStorage.getItem("footzone_cart") || "[]");
let favorites = JSON.parse(localStorage.getItem("footzone_favorites") || "[]");
let currentUser = JSON.parse(localStorage.getItem("footzone_user") || "null");
let orders = JSON.parse(localStorage.getItem("footzone_orders") || "[]");

let isRegisterMode = false;
let activeCategory = null;
let activeBrand = null;
let currentSlide = 0;
let autoSlideTimer;
let appliedCoupon = false;
let detailQuantity = 1;


/* =========================================================
   DOM
========================================================= */

const productsGrid = document.getElementById("productsGrid");
const emptyState = document.getElementById("emptyState");
const productsCount = document.getElementById("productsCount");
const productResultText = document.getElementById("productResultText");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartItemsEl = document.getElementById("cartItems");
const cartEmptyEl = document.getElementById("cartEmpty");
const cartSummary = document.getElementById("cartSummary");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");


/* =========================================================
   HELPERS
========================================================= */

function formatPrice(price) {
    return new Intl.NumberFormat("tr-TR", {
        style: "currency",
        currency: "TRY",
        maximumFractionDigits: 0
    }).format(price);
}

function saveCart() {
    localStorage.setItem("footzone_cart", JSON.stringify(cart));
}

function saveFavorites() {
    localStorage.setItem("footzone_favorites", JSON.stringify(favorites));
}

function saveUser() {
    if (currentUser) {
        localStorage.setItem("footzone_user", JSON.stringify(currentUser));
    } else {
        localStorage.removeItem("footzone_user");
    }
}

function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function scrollToProducts() {
    document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}


/* =========================================================
   PRODUCT RENDER
========================================================= */

function getFilteredProducts() {
    const searchTerm = document.getElementById("searchInput").value.trim().toLowerCase();
    const minPrice = Number(document.getElementById("minPrice").value) || 0;
    const maxPriceInput = document.getElementById("maxPrice").value;
    const maxPrice = maxPriceInput === "" ? 10000 : Number(maxPriceInput);
    const sliderMax = Number(document.getElementById("priceRange").value);

    const categoryChecks = [
        ...document.querySelectorAll(".category-checkbox:checked")
    ].map(check => check.value);

    const brandChecks = [
        ...document.querySelectorAll(".brand-checkbox:checked")
    ].map(check => check.value);

    return products.filter(product => {
        const matchesSearch =
            !searchTerm ||
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        const matchesCategory =
            categoryChecks.length === 0
                ? !activeCategory || product.category === activeCategory
                : categoryChecks.includes(product.category);

        const matchesBrand =
            brandChecks.length === 0
                ? !activeBrand || product.brand === activeBrand
                : brandChecks.includes(product.brand);

        const matchesPrice =
            product.price >= minPrice &&
            product.price <= Math.min(maxPrice, sliderMax);

        return matchesSearch && matchesCategory && matchesBrand && matchesPrice;
    });
}

function sortProducts(productList) {
    const sort = document.getElementById("sortProducts").value;
    const copied = [...productList];

    switch (sort) {
        case "priceLow":
            copied.sort((a, b) => a.price - b.price);
            break;
        case "priceHigh":
            copied.sort((a, b) => b.price - a.price);
            break;
        case "rating":
            copied.sort((a, b) => b.rating - a.rating);
            break;
        case "newest":
            copied.sort((a, b) => Number(b.newest) - Number(a.newest));
            break;
        default:
            copied.sort((a, b) => {
                if (a.badge && !b.badge) return -1;
                if (!a.badge && b.badge) return 1;
                return b.rating - a.rating;
            });
    }
    return copied;
}

function createProductCard(product) {
    const favoriteActive = favorites.includes(product.id);
    const card = document.createElement("article");
    card.className = "product-card";

    card.innerHTML = `
        <div class="product-image-wrap">
            <img
                src="${product.image}"
                alt="${product.name}"
                class="product-image"
                loading="lazy"
                onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';"
            >
            <div class="product-badges">
                ${
                    product.badge
                        ? `<span class="product-badge ${product.sale ? "sale" : ""}">${product.badge}</span>`
                        : ""
                }
            </div>
            <button
                class="favorite-btn ${favoriteActive ? "active" : ""}"
                data-favorite="${product.id}"
                title="Favorilere ekle"
            >
                <i class="${favoriteActive ? "fa-solid" : "fa-regular"} fa-heart"></i>
            </button>
            <button
                class="quick-view-btn"
                data-quick-view="${product.id}"
            >
                Hızlı Görüntüle
            </button>
        </div>

        <div class="product-info">
            <div class="product-brand">${product.brand}</div>
            <h3 class="product-name">${product.name}</h3>
            <div class="rating">
                ${getStars(product.rating)}
                <span>${product.rating} (${product.reviews})</span>
            </div>
            <div class="product-bottom">
                <div class="price-area">
                    ${
                        product.oldPrice
                            ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>`
                            : ""
                    }
                    <span class="price">${formatPrice(product.price)}</span>
                </div>
                <button
                    class="add-cart-btn"
                    data-add-cart="${product.id}"
                    aria-label="Sepete ekle"
                    title="Sepete ekle"
                >
                    <i class="fa-solid fa-plus"></i>
                </button>
            </div>
        </div>
    `;

    return card;
}

function renderProducts() {
    const filtered = sortProducts(getFilteredProducts());

    productsGrid.innerHTML = "";
    productsCount.textContent = `${filtered.length} ürün`;
    productResultText.textContent = `${filtered.length} ürün listeleniyor.`;
    emptyState.classList.toggle("show", filtered.length === 0);

    filtered.forEach(product => {
        productsGrid.appendChild(createProductCard(product));
    });
}

function getStars(rating) {
    const rounded = Math.round(rating);
    let html = "";
    for (let i = 1; i <= 5; i++) {
        html += `<i class="${i <= rounded ? "fa-solid" : "fa-regular"} fa-star"></i>`;
    }
    return html;
}


/* =========================================================
   PRODUCT CLICK EVENTS
========================================================= */

productsGrid.addEventListener("click", event => {
    const favoriteButton = event.target.closest("[data-favorite]");
    if (favoriteButton) {
        toggleFavorite(Number(favoriteButton.dataset.favorite));
        return;
    }

    const addButton = event.target.closest("[data-add-cart]");
    if (addButton) {
        addToCart(Number(addButton.dataset.addCart));
        return;
    }

    const quickButton = event.target.closest("[data-quick-view]");
    if (quickButton) {
        openProductModal(Number(quickButton.dataset.quickView));
    }
});


/* =========================================================
   FAVORITES
========================================================= */

function toggleFavorite(productId) {
    if (favorites.includes(productId)) {
        favorites = favorites.filter(id => id !== productId);
        showToast("Ürün favorilerden kaldırıldı.");
    } else {
        favorites.push(productId);
        showToast("Ürün favorilere eklendi.");
    }

    saveFavorites();
    updateHeaderCounters();
    renderProducts();
}

function showFavorites() {
    const favoriteProducts = products.filter(product =>
        favorites.includes(product.id)
    );

    if (favoriteProducts.length === 0) {
        showToast("Henüz favori ürünün yok.");
        return;
    }

    document.getElementById("searchInput").value = "";
    activeCategory = null;
    activeBrand = null;

    document.querySelectorAll(".category-checkbox, .brand-checkbox").forEach(checkbox => {
        checkbox.checked = false;
    });

    productsGrid.innerHTML = "";
    favoriteProducts.forEach(product => {
        productsGrid.appendChild(createProductCard(product));
    });

    productsCount.textContent = `${favoriteProducts.length} favori`;
    productResultText.textContent = "Favori ürünlerin.";
    emptyState.classList.remove("show");
    scrollToProducts();
}


/* =========================================================
   CART
========================================================= */

function addToCart(productId, quantity = 1) {
    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ id: productId, quantity });
    }

    saveCart();
    updateCartUI();
    showToast("Ürün sepete eklendi.");
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function changeQuantity(productId, change) {
    const item = cart.find(cartItem => cartItem.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    saveCart();
    updateCartUI();
}

function getCartSubtotal() {
    return cart.reduce((total, item) => {
        const product = products.find(p => p.id === item.id);
        return product ? total + product.price * item.quantity : total;
    }, 0);
}

function updateCartUI() {
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cartCount").textContent = itemCount;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = "";
        cartItemsEl.style.display = "none";
        cartEmptyEl.classList.add("show");
        cartSummary.style.display = "none";
    } else {
        cartItemsEl.style.display = "block";
        cartEmptyEl.classList.remove("show");
        cartSummary.style.display = "block";
        cartItemsEl.innerHTML = "";

        cart.forEach(item => {
            const product = products.find(p => p.id === item.id);
            if (!product) return;

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";
            cartItem.innerHTML = `
                <div class="cart-item-image">
                    <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                </div>
                <div class="cart-item-info">
                    <h4>${product.name}</h4>
                    <span>${product.brand}</span>
                    <div class="qty-controls">
                        <button data-minus="${product.id}">−</button>
                        <span>${item.quantity}</span>
                        <button data-plus="${product.id}">+</button>
                    </div>
                    <button class="remove-item" data-remove="${product.id}">Ürünü kaldır</button>
                </div>
                <div class="cart-item-price">${formatPrice(product.price * item.quantity)}</div>
            `;
            cartItemsEl.appendChild(cartItem);
        });
    }

    const subtotal = getCartSubtotal();
    const shipping = subtotal === 0 ? 0 : subtotal >= 1500 ? 0 : 79.9;
    const discount = appliedCoupon ? subtotal * 0.1 : 0;
    const total = subtotal + shipping - discount;

    document.getElementById("subtotal").textContent = formatPrice(subtotal);
    document.getElementById("shippingPrice").textContent =
        shipping === 0 ? "Ücretsiz" : formatPrice(shipping);
    document.getElementById("discountPrice").textContent = `-${formatPrice(discount)}`;
    document.getElementById("cartTotal").textContent = formatPrice(total);
}

cartItemsEl.addEventListener("click", event => {
    const plus = event.target.closest("[data-plus]");
    const minus = event.target.closest("[data-minus]");
    const remove = event.target.closest("[data-remove]");

    if (plus) changeQuantity(Number(plus.dataset.plus), 1);
    if (minus) changeQuantity(Number(minus.dataset.minus), -1);
    if (remove) {
        removeFromCart(Number(remove.dataset.remove));
        showToast("Ürün sepetten kaldırıldı.");
    }
});


/* =========================================================
   CART DRAWER
========================================================= */

function openCart() {
    updateCartUI();
    cartDrawer.classList.add("open");
    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeCart() {
    cartDrawer.classList.remove("open");
    overlay.classList.remove("show");
    document.body.style.overflow = "";
}

document.getElementById("cartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

document.getElementById("cartEmptyShopBtn").addEventListener("click", () => {
    closeCart();
    scrollToProducts();
});

// DÜZELTİLDİ: Ödemeye Geç butonuna tıklama olayı bağlandı
document.getElementById("checkoutBtn").addEventListener("click", openCheckout);


/* =========================================================
   COUPON
========================================================= */

document.getElementById("couponBtn").addEventListener("click", () => {
    const code = document.getElementById("couponInput").value.trim().toUpperCase();
    if (code === "FOOT10") {
        appliedCoupon = true;
        showToast("%10 indirim kuponu uygulandı.");
        updateCartUI();
    } else {
        showToast("Geçersiz kupon kodu. (İpucu: FOOT10)");
    }
});


/* =========================================================
   CHECKOUT & ORDER COMPLETION
========================================================= */

function openCheckout() {
    if (cart.length === 0) {
        showToast("Ödeme için sepetine ürün eklemelisin.");
        return;
    }

    // Giriş yapmış kullanıcı varsa bilgilerini otomatik doldur
    if (currentUser) {
        const parts = currentUser.name.split(" ");
        document.getElementById("firstName").value = parts[0] || "";
        document.getElementById("lastName").value = parts.slice(1).join(" ") || "";
        document.getElementById("checkoutEmail").value = currentUser.email || "";
        document.getElementById("cardHolder").value = currentUser.name.toUpperCase();
    }

    closeCart();
    renderCheckoutSummary();
    openModal("checkoutModal");
}

function renderCheckoutSummary() {
    const container = document.getElementById("checkoutItems");
    container.innerHTML = "";

    cart.forEach(item => {
        const product = products.find(p => p.id === item.id);
        if (!product) return;

        const row = document.createElement("div");
        row.className = "checkout-item-summary";
        row.innerHTML = `
            <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
            <div>
                <strong>${product.name}</strong>
                <span>${item.quantity} adet</span>
            </div>
            <strong>${formatPrice(product.price * item.quantity)}</strong>
        `;
        container.appendChild(row);
    });

    const subtotal = getCartSubtotal();
    const shipping = subtotal >= 1500 ? 0 : 79.9;
    const discount = appliedCoupon ? subtotal * 0.1 : 0;
    const total = subtotal + shipping - discount;

    document.getElementById("checkoutSubtotal").textContent = formatPrice(subtotal);
    document.getElementById("checkoutShipping").textContent =
        shipping === 0 ? "Ücretsiz" : formatPrice(shipping);
    document.getElementById("checkoutDiscount").textContent = `-${formatPrice(discount)}`;
    document.getElementById("checkoutTotal").textContent = formatPrice(total);
}

// Kart numarası otomatik boşluk formatlama
document.getElementById("cardNumber").addEventListener("input", e => {
    let val = e.target.value.replace(/\D/g, "").substring(0, 16);
    e.target.value = val.replace(/(.{4})/g, "$1 ").trim();
});

// Son kullanma tarihi AA/YY formatlama
document.getElementById("cardExpiry").addEventListener("input", e => {
    let val = e.target.value.replace(/\D/g, "").substring(0, 4);
    if (val.length >= 3) {
        val = val.substring(0, 2) + "/" + val.substring(2);
    }
    e.target.value = val;
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
    event.preventDefault();

    if (cart.length === 0) {
        showToast("Sepetin boş.");
        return;
    }

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const email = document.getElementById("checkoutEmail").value.trim();
    const city = document.getElementById("citySelect").value;

    const orderId = "FZ-" + Math.floor(100000 + Math.random() * 900000);

    orders.push({
        orderId,
        customer: `${firstName} ${lastName}`,
        email,
        city,
        date: new Date().toLocaleDateString("tr-TR")
    });
    localStorage.setItem("footzone_orders", JSON.stringify(orders));

    document.getElementById("orderNumber").textContent = orderId;
    document.getElementById("successCustomerNote").textContent =
        `Teşekkürler ${firstName}! ${city} adresine gönderilecek siparişin onaylandı. Detaylar ${email} adresine iletildi.`;

    cart = [];
    appliedCoupon = false;
    document.getElementById("couponInput").value = "";
    saveCart();
    updateCartUI();
    event.target.reset();

    closeModal("checkoutModal");
    openModal("successModal");
});


/* =========================================================
   USER AUTH (GİRİŞ / ÜYELİK / ÇIKIŞ)
========================================================= */

function updateAuthUI() {
    const label = document.getElementById("accountBtnLabel");
    const authFormContainer = document.getElementById("authFormContainer");
    const userProfileContainer = document.getElementById("userProfileContainer");

    if (currentUser) {
        label.textContent = currentUser.name.split(" ")[0];
        authFormContainer.style.display = "none";
        userProfileContainer.style.display = "block";
        document.getElementById("profileUserName").textContent = currentUser.name;
        document.getElementById("profileUserEmail").textContent = currentUser.email;
        document.getElementById("profileFavCount").textContent = favorites.length;
        document.getElementById("profileOrderCount").textContent = orders.length;
    } else {
        label.textContent = "Hesabım";
        authFormContainer.style.display = "block";
        userProfileContainer.style.display = "none";
    }
}

document.getElementById("accountBtn").addEventListener("click", () => {
    updateAuthUI();
    openModal("accountModal");
});

document.getElementById("registerSwitch").addEventListener("click", () => {
    isRegisterMode = !isRegisterMode;

    const title = document.getElementById("authTitle");
    const subtitle = document.getElementById("authSubtitle");
    const nameLabel = document.getElementById("nameFieldLabel");
    const nameInput = document.getElementById("authNameInput");
    const submitBtn = document.getElementById("authSubmitBtn");
    const promptText = document.getElementById("registerPromptText");
    const switchBtn = document.getElementById("registerSwitch");

    if (isRegisterMode) {
        title.textContent = "Yeni hesap oluştur";
        subtitle.textContent = "FOOTZONE ayrıcalıklarından hemen yararlan.";
        nameLabel.style.display = "flex";
        nameInput.required = true;
        submitBtn.textContent = "Üye Ol";
        promptText.textContent = "Zaten hesabın var mı?";
        switchBtn.textContent = "Giriş Yap";
    } else {
        title.textContent = "Hesabına giriş yap";
        subtitle.textContent = "Siparişlerini takip et, favorilerini kaydet.";
        nameLabel.style.display = "none";
        nameInput.required = false;
        submitBtn.textContent = "Giriş Yap";
        promptText.textContent = "Hesabın yok mu?";
        switchBtn.textContent = "Üye Ol";
    }
});

document.getElementById("loginForm").addEventListener("submit", event => {
    event.preventDefault();

    const email = document.getElementById("authEmailInput").value.trim();
    const rawName = document.getElementById("authNameInput").value.trim();

    // Eğer kayıt modundaysa girilen adı al, giriş modundaysa e-postadan isim üret
    const displayName =
        isRegisterMode && rawName
            ? rawName
            : email
                  .split("@")[0]
                  .replace(/[._-]/g, " ")
                  .replace(/\b\w/g, l => l.toUpperCase());

    currentUser = {
        name: displayName,
        email
    };

    saveUser();
    updateAuthUI();
    event.target.reset();
    closeModal("accountModal");
    showToast(`Hoş geldin, ${displayName}!`);
});

document.getElementById("googleLoginBtn").addEventListener("click", () => {
    currentUser = {
        name: "Footzone Üyesi",
        email: "uye@footzone.com"
    };
    saveUser();
    updateAuthUI();
    closeModal("accountModal");
    showToast("Google hesabı ile giriş yapıldı!");
});

document.getElementById("logoutBtn").addEventListener("click", () => {
    currentUser = null;
    saveUser();
    updateAuthUI();
    closeModal("accountModal");
    showToast("Hesabından çıkış yapıldı.");
});

document.getElementById("forgotPasswordLink").addEventListener("click", e => {
    e.preventDefault();
    showToast("Şifre sıfırlama bağlantısı e-posta adresine gönderildi.");
});


/* =========================================================
   PRODUCT MODAL
========================================================= */

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    detailQuantity = 1;

    document.getElementById("productModalContent").innerHTML = `
        <div class="product-detail">
            <div class="product-detail-image">
                <img src="${product.image}" alt="${product.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
            </div>

            <div class="product-detail-content">
                <div class="product-brand">${product.brand}</div>
                <h2>${product.name}</h2>

                <div class="rating">
                    ${getStars(product.rating)}
                    <span>${product.rating} (${product.reviews} değerlendirme)</span>
                </div>

                <div class="detail-price">
                    ${
                        product.oldPrice
                            ? `<span class="detail-old-price">${formatPrice(product.oldPrice)}</span>`
                            : ""
                    }
                    ${formatPrice(product.price)}
                </div>

                <p class="detail-description">${product.description}</p>

                <div class="option-title">Beden seç</div>
                <div class="option-buttons" id="sizeOptions">
                    <button class="active">S</button>
                    <button>M</button>
                    <button>L</button>
                    <button>XL</button>
                </div>

                <div class="option-title">Miktar</div>
                <div class="detail-add">
                    <div class="detail-quantity">
                        <button id="detailMinus">−</button>
                        <span id="detailQty">1</span>
                        <button id="detailPlus">+</button>
                    </div>
                    <button class="btn btn-primary" id="detailAddButton">
                        Sepete Ekle
                        <i class="fa-solid fa-bag-shopping"></i>
                    </button>
                </div>
            </div>
        </div>
    `;

    document.getElementById("sizeOptions").querySelectorAll("button").forEach(button => {
        button.addEventListener("click", () => {
            document.querySelectorAll("#sizeOptions button").forEach(btn =>
                btn.classList.remove("active")
            );
            button.classList.add("active");
        });
    });

    document.getElementById("detailMinus").addEventListener("click", () => {
        if (detailQuantity > 1) {
            detailQuantity--;
            document.getElementById("detailQty").textContent = detailQuantity;
        }
    });

    document.getElementById("detailPlus").addEventListener("click", () => {
        if (detailQuantity < 10) {
            detailQuantity++;
            document.getElementById("detailQty").textContent = detailQuantity;
        }
    });

    document.getElementById("detailAddButton").addEventListener("click", () => {
        addToCart(product.id, detailQuantity);
        closeModal("productModal");
        openCart();
    });

    openModal("productModal");
}


/* =========================================================
   MODAL SYSTEM
========================================================= */

function openModal(modalId) {
    document.getElementById(modalId).classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
    document.getElementById(modalId).classList.remove("show");
    if (!document.querySelector(".modal.show")) {
        document.body.style.overflow = "";
    }
}

document.querySelectorAll("[data-close]").forEach(button => {
    button.addEventListener("click", () => closeModal(button.dataset.close));
});

document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", event => {
        if (event.target === modal) closeModal(modal.id);
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        document.querySelectorAll(".modal.show").forEach(modal => closeModal(modal.id));
        closeCart();
    }
});


/* =========================================================
   SEARCH
========================================================= */

const searchInput = document.getElementById("searchInput");
const searchPreview = document.getElementById("searchPreview");

searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();

    if (query.length < 2) {
        searchPreview.classList.remove("show");
        return;
    }

    const matches = products
        .filter(
            product =>
                product.name.toLowerCase().includes(query) ||
                product.brand.toLowerCase().includes(query) ||
                product.category.toLowerCase().includes(query)
        )
        .slice(0, 5);

    if (matches.length === 0) {
        searchPreview.innerHTML = `<div style="padding:18px;font-size:11px;color:#888;">Ürün bulunamadı.</div>`;
    } else {
        searchPreview.innerHTML = "";
        matches.forEach(product => {
            const item = document.createElement("div");
            item.className = "search-preview-item";
            item.innerHTML = `
                <img src="${product.image}" alt="" onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}';">
                <div>
                    <strong>${product.name}</strong>
                    <span>${product.brand}</span>
                </div>
                <strong>${formatPrice(product.price)}</strong>
            `;
            item.addEventListener("click", () => {
                openProductModal(product.id);
                searchPreview.classList.remove("show");
            });
            searchPreview.appendChild(item);
        });
    }

    searchPreview.classList.add("show");
});

document.getElementById("searchForm").addEventListener("submit", event => {
    event.preventDefault();
    searchPreview.classList.remove("show");
    activeCategory = null;
    activeBrand = null;
    document.querySelectorAll(".category-checkbox, .brand-checkbox").forEach(cb => (cb.checked = false));
    renderProducts();
    scrollToProducts();
});

document.addEventListener("click", event => {
    if (!event.target.closest(".search-wrapper")) {
        searchPreview.classList.remove("show");
    }
});


/* =========================================================
   FILTER SYSTEM
========================================================= */

document.querySelectorAll(".category-checkbox").forEach(checkbox => {
    checkbox.addEventListener("change", () => {
        activeCategory = null;
        renderProducts();
    });
});

document.querySelectorAll(".brand-checkbox").forEach(checkbox => {
    checkbox.addEventListener("change", () => {
        activeBrand = null;
        renderProducts();
    });
});

document.getElementById("sortProducts").addEventListener("change", renderProducts);
document.getElementById("minPrice").addEventListener("input", renderProducts);
document.getElementById("maxPrice").addEventListener("input", renderProducts);

const priceRange = document.getElementById("priceRange");
priceRange.addEventListener("input", () => {
    document.getElementById("rangeValue").textContent = formatPrice(Number(priceRange.value));
    renderProducts();
});

document.querySelectorAll(".size-btn").forEach(button => {
    button.addEventListener("click", () => button.classList.toggle("active"));
});

function activateCategory(category) {
    activeCategory = category;
    activeBrand = null;

    document.querySelectorAll(".category-checkbox").forEach(checkbox => {
        checkbox.checked = checkbox.value === category;
    });
    document.querySelectorAll(".brand-checkbox").forEach(checkbox => {
        checkbox.checked = false;
    });

    renderProducts();
    scrollToProducts();
}

document.addEventListener("click", event => {
    const categoryButton = event.target.closest("[data-category]");
    if (categoryButton) {
        event.preventDefault();
        activateCategory(categoryButton.dataset.category);
        document.getElementById("megaMenu").classList.remove("show");
    }

    const filterButton = event.target.closest("[data-filter]");
    if (filterButton) {
        event.preventDefault();
        activateCategory(filterButton.dataset.filter);
    }

    const brandButton = event.target.closest("[data-brand]");
    if (brandButton) {
        event.preventDefault();
        activeBrand = brandButton.dataset.brand;
        activeCategory = null;

        document.querySelectorAll(".brand-checkbox").forEach(checkbox => {
            checkbox.checked = checkbox.value === activeBrand;
        });
        document.querySelectorAll(".category-checkbox").forEach(checkbox => {
            checkbox.checked = false;
        });

        renderProducts();
        scrollToProducts();
    }
});

document.getElementById("navNewArrivals").addEventListener("click", e => {
    e.preventDefault();
    clearFilters();
    document.getElementById("sortProducts").value = "newest";
    renderProducts();
    scrollToProducts();
});

function clearFilters() {
    activeCategory = null;
    activeBrand = null;
    document.getElementById("searchInput").value = "";
    document.getElementById("minPrice").value = "";
    document.getElementById("maxPrice").value = "";
    document.getElementById("priceRange").value = "10000";
    document.getElementById("rangeValue").textContent = "₺10.000";

    document.querySelectorAll(".category-checkbox, .brand-checkbox").forEach(cb => (cb.checked = false));
    document.querySelectorAll(".size-btn").forEach(btn => btn.classList.remove("active"));

    renderProducts();
}

document.getElementById("clearFiltersBtn").addEventListener("click", clearFilters);
document.getElementById("resetFiltersBtn").addEventListener("click", clearFilters);
document.getElementById("allCategoriesBtn").addEventListener("click", () => {
    clearFilters();
    scrollToProducts();
});


/* =========================================================
   MEGA MENU & SLIDER
========================================================= */

const categoriesBtn = document.getElementById("categoriesBtn");
const megaMenu = document.getElementById("megaMenu");

categoriesBtn.addEventListener("click", event => {
    event.stopPropagation();
    megaMenu.classList.toggle("show");
});

document.addEventListener("click", event => {
    if (!event.target.closest(".category-menu")) {
        megaMenu.classList.remove("show");
    }
});

const slides = [...document.querySelectorAll(".hero-slide")];
const sliderDots = document.getElementById("sliderDots");

function createSliderDots() {
    sliderDots.innerHTML = "";
    slides.forEach((_, index) => {
        const dot = document.createElement("button");
        dot.className = "slider-dot";
        if (index === currentSlide) dot.classList.add("active");
        dot.addEventListener("click", () => {
            showSlide(index);
            restartSlider();
        });
        sliderDots.appendChild(dot);
    });
}

function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    [...sliderDots.children].forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function previousSlide() {
    showSlide(currentSlide - 1);
}

function restartSlider() {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(nextSlide, 6000);
}

document.getElementById("nextSlide").addEventListener("click", () => {
    nextSlide();
    restartSlider();
});

document.getElementById("prevSlide").addEventListener("click", () => {
    previousSlide();
    restartSlider();
});

createSliderDots();
restartSlider();


/* =========================================================
   HERO BUTTONS, THEME & NEWSLETTER
========================================================= */

document.getElementById("heroShopBtn").addEventListener("click", scrollToProducts);
document.getElementById("heroCampaignBtn").addEventListener("click", () => {
    document.getElementById("campaigns").scrollIntoView({ behavior: "smooth" });
});
document.getElementById("promoShopBtn").addEventListener("click", () => {
    document.getElementById("sortProducts").value = "priceLow";
    renderProducts();
    scrollToProducts();
});
document.getElementById("proCollectionBtn").addEventListener("click", () => activateCategory("Krampon"));

document.getElementById("themeBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    const icon = document.querySelector("#themeBtn i");
    const isDark = document.body.classList.contains("dark");
    icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    localStorage.setItem("footzone_theme", isDark ? "dark" : "light");
});

if (localStorage.getItem("footzone_theme") === "dark") {
    document.body.classList.add("dark");
    document.querySelector("#themeBtn i").className = "fa-solid fa-sun";
}

document.getElementById("newsletterForm").addEventListener("submit", event => {
    event.preventDefault();
    const email = document.getElementById("newsletterEmail").value;
    if (!email) return;
    showToast("Bültene başarıyla kaydoldun!");
    event.target.reset();
});


/* =========================================================
   INFO MODALS & STORE LOCATOR
========================================================= */

const modalContent = {
    shipping: `
        <div class="info-content">
            <span class="section-kicker">YARDIM</span>
            <h2>Kargo & Teslimat</h2>
            <p>Siparişlerin 1-3 iş günü içerisinde kargoya teslim edilir.</p>
            <h3>Ücretsiz Kargo</h3>
            <p>1.500 TL ve üzerindeki siparişlerde kargo ücretsizdir.</p>
        </div>
    `,
    returns: `
        <div class="info-content">
            <span class="section-kicker">YARDIM</span>
            <h2>İade & Değişim</h2>
            <p>Kullanılmamış ürünleri orijinal ambalajıyla 30 gün içerisinde ücretsiz iade edebilirsin.</p>
        </div>
    `,
    size: `
        <div class="info-content">
            <span class="section-kicker">REHBER</span>
            <h2>Beden Rehberi</h2>
            <h3>Forma</h3>
            <p>Standart kalıptır. Rahat kesim tercih ediyorsanız bir beden büyük seçebilirsiniz.</p>
            <h3>Krampon</h3>
            <p>Ayak uzunluğunu santimetre olarak ölçerek yarım numara büyük tercih etmeniz önerilir.</p>
        </div>
    `,
    faq: `
        <div class="info-content">
            <span class="section-kicker">YARDIM</span>
            <h2>Sık Sorulan Sorular</h2>
            <h3>Siparişimi nasıl takip ederim?</h3>
            <p>Sipariş oluşturulduktan sonra sipariş numaranız ve kargo takip bilgileriniz e-posta ile paylaşılır.</p>
        </div>
    `,
    about: `
        <div class="info-content">
            <span class="section-kicker">FOOTZONE</span>
            <h2>Hakkımızda</h2>
            <p>FOOTZONE futbol tutkusunu modern e-ticaret deneyimiyle birleştiren profesyonel bir futbol mağazasıdır.</p>
        </div>
    `,
    contact: `
        <div class="info-content">
            <span class="section-kicker">DESTEK</span>
            <h2>İletişim</h2>
            <p>Müşteri hizmetlerimize haftanın 7 günü ulaşabilirsiniz.</p>
            <h3>E-posta</h3>
            <p>destek@footzone.com</p>
            <h3>Telefon</h3>
            <p>0850 123 45 67</p>
        </div>
    `,
    privacy: `
        <div class="info-content">
            <span class="section-kicker">GÜVENLİK</span>
            <h2>Gizlilik Politikası</h2>
            <p>Kullanıcı bilgileriniz 256-bit SSL sertifikası ve KVKK standartları kapsamında korunmaktadır.</p>
        </div>
    `
};

document.querySelectorAll("[data-modal]").forEach(link => {
    link.addEventListener("click", event => {
        event.preventDefault();
        const modalName = link.dataset.modal;
        document.getElementById("infoModalContent").innerHTML =
            modalContent[modalName] || `<div class="info-content"><h2>Bilgi</h2></div>`;
        openModal("infoModal");
    });
});

function openStoreInfo() {
    document.getElementById("infoModalContent").innerHTML = `
        <div class="info-content">
            <span class="section-kicker">FOOTZONE</span>
            <h2>Mağazalarımız</h2>
            <h3>İstanbul</h3>
            <p>Bağdat Caddesi, Kadıköy</p>
            <h3>Ankara</h3>
            <p>Tunalı Hilmi Caddesi, Çankaya</p>
            <h3>İzmir</h3>
            <p>Alsancak, Konak</p>
        </div>
    `;
    openModal("infoModal");
}

document.getElementById("storeLocatorBtn").addEventListener("click", e => {
    e.preventDefault();
    openStoreInfo();
});
document.getElementById("storeFooterBtn").addEventListener("click", e => {
    e.preventDefault();
    openStoreInfo();
});


/* =========================================================
   MOBILE CONTROLS & INIT
========================================================= */

document.getElementById("mobileFilterBtn").addEventListener("click", () => {
    document.getElementById("filtersPanel").classList.add("open");
});

document.getElementById("closeFiltersBtn").addEventListener("click", () => {
    document.getElementById("filtersPanel").classList.remove("open");
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
    megaMenu.classList.toggle("show");
});

document.querySelectorAll("[data-mobile-action]").forEach(button => {
    button.addEventListener("click", () => {
        const action = button.dataset.mobileAction;
        if (action === "home") window.scrollTo({ top: 0, behavior: "smooth" });
        if (action === "categories") scrollToProducts();
        if (action === "favorites") showFavorites();
        if (action === "cart") openCart();
    });
});

document.getElementById("favoriteHeaderBtn").addEventListener("click", showFavorites);

function updateHeaderCounters() {
    document.getElementById("favoriteCount").textContent = favorites.length;
    const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
    document.getElementById("cartCount").textContent = itemCount;
}

document.getElementById("logo").addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
});

function init() {
    renderProducts();
    updateCartUI();
    updateHeaderCounters();
    updateAuthUI();
}

init();