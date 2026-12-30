
/* =========================================
   FORME — MAIN JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initMobileMenu();
    renderFeaturedProducts();
    initCart();
    initNewsletter();
});

/* =========================================
   MOBILE NAVIGATION
========================================= */

function initMobileMenu() {
    const menuToggle = document.querySelector(".menu-toggle");
    const navLinks = document.querySelector(".nav-links");

    if (!menuToggle || !navLinks) return;

    menuToggle.addEventListener("click", () => {
        const isOpen = navLinks.classList.toggle("active");

        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });

    document.addEventListener("click", event => {
        const clickedInsideMenu = navLinks.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            navLinks.classList.remove("active");
            menuToggle.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        }
    });
}

/* =========================================
   FEATURED PRODUCTS
========================================= */

function renderFeaturedProducts() {
    const featuredGrid = document.getElementById("featured-grid");

    if (!featuredGrid || typeof products === "undefined") return;

    const featuredProducts = getFeaturedProducts();

    featuredGrid.innerHTML = featuredProducts.map(product => `
        <article class="product-card">
            <div class="product-card-image">
                <a href="product.html?id=${product.id}" aria-label="View ${product.name}">
                    <img
                        src="${product.images[0]}"
                        alt="${product.name}"
                        loading="lazy"
                        onerror="this.style.opacity='0'"
                    >
                </a>

                ${product.badge ? `
                    <span class="product-badge">${product.badge}</span>
                ` : ""}

                <button
                    class="add-to-cart"
                    type="button"
                    data-product-id="${product.id}"
                    aria-label="Add ${product.name} to cart"
                >
                    ADD TO BAG
                </button>
            </div>

            <div class="product-card-info">
                <h3>
                    <a href="product.html?id=${product.id}">
                        ${product.name}
                    </a>
                </h3>

                <span class="product-price">
                    ${formatPrice(product.price)}
                </span>
            </div>
        </article>
    `).join("");

    featuredGrid.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", () => {
            const productId = Number(button.dataset.productId);
            addToCart(productId);

            const originalText = button.textContent;
            button.textContent = "ADDED";

            setTimeout(() => {
                button.textContent = originalText;
            }, 1200);
        });
    });
}

/* =========================================
   CART SYSTEM
========================================= */

function getCart() {
    try {
        return JSON.parse(localStorage.getItem("forme-cart")) || [];
    } catch (error) {
        console.error("Could not read cart:", error);
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem("forme-cart", JSON.stringify(cart));
}

function addToCart(productId, quantity = 1, variant = null) {
    const product = getProductById(productId);

    if (!product) return;

    const cart = getCart();

    const selectedVariant = variant || product.variants[0];

    const existingItem = cart.find(item =>
        item.id === product.id && item.variant === selectedVariant
    );

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            id: product.id,
            quantity,
            variant: selectedVariant
        });
    }

    saveCart(cart);
    updateCartCount();
}

function updateCartCount() {
    const cartCount = document.querySelector(".cart-count");

    if (!cartCount) return;

    const totalItems = getCart().reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalItems;
    cartCount.setAttribute("aria-label", `${totalItems} items in bag`);
}

function initCart() {
    updateCartCount();
}

/* =========================================
   NEWSLETTER — FRONTEND DEMO
========================================= */

function initNewsletter() {
    const newsletterForm = document.getElementById("newsletter-form");
    const newsletterEmail = document.getElementById("newsletter-email");
    const newsletterMessage = document.getElementById("newsletter-message");

    if (!newsletterForm || !newsletterEmail || !newsletterMessage) return;

    newsletterForm.addEventListener("submit", event => {
        event.preventDefault();

        const email = newsletterEmail.value.trim();

        if (!email || !newsletterEmail.checkValidity()) {
            newsletterMessage.textContent = "Please enter a valid email address.";
            newsletterMessage.classList.add("error");
            newsletterMessage.classList.remove("success");
            return;
        }

        newsletterMessage.textContent =
            "Thank you for subscribing! This is a demo form.";
        newsletterMessage.classList.add("success");
        newsletterMessage.classList.remove("error");

        newsletterForm.reset();
    });
}