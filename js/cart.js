
/* =========================================
   FORME — SHOPPING CART
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initCartPage();
});

function initCartPage() {
    const cartItemsContainer = document.getElementById("cart-items");

    if (!cartItemsContainer) return;

    renderCart();
}

/* =========================================
   CART DATA
========================================= */

function getCartItems() {
    try {
        const cart = JSON.parse(localStorage.getItem("forme-cart")) || [];

        if (!Array.isArray(cart)) return [];

        return cart.filter(item =>
            Number.isInteger(Number(item.id)) &&
            Number.isInteger(Number(item.quantity)) &&
            Number(item.quantity) > 0 &&
            getProductById(item.id)
        );
    } catch (error) {
        console.error("Could not load cart:", error);
        return [];
    }
}

function saveCartItems(cart) {
    localStorage.setItem("forme-cart", JSON.stringify(cart));

    if (typeof updateCartCount === "function") {
        updateCartCount();
    }
}

/* =========================================
   CART RENDERING
========================================= */

function renderCart() {
    const cart = getCartItems();

    const cartItemsContainer = document.getElementById("cart-items");
    const cartLayout = document.getElementById("cart-layout");
    const emptyState = document.getElementById("cart-empty-state");
    const cartItemCount = document.getElementById("cart-item-count");

    if (!cartItemsContainer) return;

    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartItemCount.textContent =
        `${totalQuantity} ${totalQuantity === 1 ? "ITEM" : "ITEMS"}`;

    if (cart.length === 0) {
        cartLayout.hidden = true;
        emptyState.hidden = false;
        cartItemsContainer.innerHTML = "";
        updateCartSummary([]);
        return;
    }

    cartLayout.hidden = false;
    emptyState.hidden = true;

    cartItemsContainer.innerHTML = cart.map(item => {
        const product = getProductById(item.id);

        const variant = product.variants.includes(item.variant)
            ? item.variant
            : product.variants[0];

        const itemTotal = product.price * item.quantity;

        return `
            <article class="cart-item" data-product-id="${product.id}"
                data-variant="${variant}">

                <a href="product.html?id=${product.id}"
                    class="cart-item-image"
                    aria-label="View ${product.name}">

                    <img
                        src="${product.images[0]}"
                        alt="${product.name}"
                        loading="lazy"
                    >

                </a>

                <div class="cart-item-info">

                    <h3>
                        <a href="product.html?id=${product.id}"
                            style="color: inherit; text-decoration: none;">
                            ${product.name}
                        </a>
                    </h3>

                    <p class="cart-item-variant">
                        ${variant}
                    </p>

                    <p class="cart-item-price">
                        ${formatPrice(product.price)}
                    </p>

                </div>

                <div class="cart-item-controls">

                    <div class="cart-item-quantity">

                        <button
                            type="button"
                            data-action="decrease"
                            aria-label="Decrease quantity of ${product.name}"
                        >−</button>

                        <span>${item.quantity}</span>

                        <button
                            type="button"
                            data-action="increase"
                            aria-label="Increase quantity of ${product.name}"
                        >+</button>

                    </div>

                    <span class="cart-item-total">
                        ${formatPrice(itemTotal)}
                    </span>

                    <button
                        type="button"
                        class="cart-item-remove"
                        data-action="remove"
                    >
                        REMOVE
                    </button>

                </div>

            </article>
        `;
    }).join("");

    attachCartEvents();
    updateCartSummary(cart);
}

/* =========================================
   CART EVENTS
========================================= */

function attachCartEvents() {
    const cartItemsContainer = document.getElementById("cart-items");

    cartItemsContainer.querySelectorAll(".cart-item").forEach(cartItem => {
        const productId = Number(cartItem.dataset.productId);
        const variant = cartItem.dataset.variant;

        cartItem.querySelectorAll("[data-action]").forEach(button => {
            button.addEventListener("click", () => {
                const action = button.dataset.action;

                if (action === "increase") {
                    changeQuantity(productId, variant, 1);
                }

                if (action === "decrease") {
                    changeQuantity(productId, variant, -1);
                }

                if (action === "remove") {
                    removeCartItem(productId, variant);
                }
            });
        });
    });
}

/* =========================================
   CHANGE QUANTITY
========================================= */

function changeQuantity(productId, variant, change) {
    const cart = getCartItems();

    const item = cart.find(item =>
        item.id === productId && item.variant === variant
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        removeCartItem(productId, variant);
        return;
    }

    if (item.quantity > 99) {
        item.quantity = 99;
    }

    saveCartItems(cart);
    renderCart();
}

/* =========================================
   REMOVE ITEM
========================================= */

function removeCartItem(productId, variant) {
    const cart = getCartItems();

    const updatedCart = cart.filter(item =>
        !(item.id === productId && item.variant === variant)
    );

    saveCartItems(updatedCart);
    renderCart();
}

/* =========================================
   ORDER SUMMARY
========================================= */

function updateCartSummary(cart) {
    const subtotalElement = document.getElementById("cart-subtotal");
    const shippingElement = document.getElementById("cart-shipping");
    const totalElement = document.getElementById("cart-total");

    const subtotal = cart.reduce((total, item) => {
        const product = getProductById(item.id);

        return total + (product ? product.price * item.quantity : 0);
    }, 0);

    const shipping = subtotal === 0 || subtotal >= 150 ? 0 : 12;

    const total = subtotal + shipping;

    subtotalElement.textContent = formatPrice(subtotal);

    if (subtotal === 0) {
        shippingElement.textContent = "Calculated at checkout";
    } else if (shipping === 0) {
        shippingElement.textContent = "FREE";
    } else {
        shippingElement.textContent = formatPrice(shipping);
    }

    totalElement.textContent = formatPrice(total);
}