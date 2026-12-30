
document.addEventListener("DOMContentLoaded", () => {
    const checkoutForm = document.getElementById("checkout-form");
    const checkoutLayout = document.getElementById("checkout-layout");
    const checkoutSuccess = document.getElementById("checkout-success");
    const checkoutEmpty = document.getElementById("checkout-empty");

    const orderItemsContainer = document.getElementById("checkout-order-items");
    const subtotalElement = document.getElementById("checkout-subtotal");
    const shippingElement = document.getElementById("checkout-shipping");
    const totalElement = document.getElementById("checkout-total");

    const successMessage = document.getElementById("checkout-success-message");

    const STANDARD_SHIPPING = 12;
    const EXPRESS_SHIPPING = 19;
    const FREE_SHIPPING_THRESHOLD = 150;

    let cartItems = [];

    function getCart() {
        try {
            const savedCart = localStorage.getItem("forme-cart");
            const parsedCart = savedCart ? JSON.parse(savedCart) : [];

            return Array.isArray(parsedCart) ? parsedCart : [];
        } catch (error) {
            console.error("Could not read the cart:", error);
            return [];
        }
    }

    function saveCart(cart) {
        localStorage.setItem("forme-cart", JSON.stringify(cart));
    }

    function getSubtotal() {
        return cartItems.reduce((total, item) => {
            const product = getProductById(item.id);

            if (!product) return total;

            return total + product.price * item.quantity;
        }, 0);
    }

    function getShippingCost() {
        const selectedShipping = document.querySelector(
            'input[name="shipping"]:checked'
        );

        if (selectedShipping?.value === "express") {
            return EXPRESS_SHIPPING;
        }

        return getSubtotal() >= FREE_SHIPPING_THRESHOLD
            ? 0
            : STANDARD_SHIPPING;
    }

    function renderOrderItems() {
        if (!orderItemsContainer) return;

        orderItemsContainer.innerHTML = cartItems.map(item => {
            const product = getProductById(item.id);

            if (!product) return "";

            const itemTotal = product.price * item.quantity;
            const image = product.images?.[0] || "";

            return `
                <div class="checkout-order-item">
                    <div class="checkout-order-item-image">
                        <img src="${image}" alt="${product.name}">
                    </div>

                    <div class="checkout-order-item-info">
                        <h4>${product.name}</h4>
                        <p>Quantity: ${item.quantity}</p>
                        ${item.variant ? `<p>${item.variant}</p>` : ""}
                    </div>

                    <div class="checkout-order-item-price">
                        ${formatPrice(itemTotal)}
                    </div>
                </div>
            `;
        }).join("");
    }

    function updateOrderSummary() {
        const subtotal = getSubtotal();
        const shipping = getShippingCost();
        const total = subtotal + shipping;

        if (subtotalElement) {
            subtotalElement.textContent = formatPrice(subtotal);
        }

        if (shippingElement) {
            shippingElement.textContent = shipping === 0
                ? "FREE"
                : formatPrice(shipping);
        }

        if (totalElement) {
            totalElement.textContent = formatPrice(total);
        }
    }

    function showEmptyCart() {
        if (checkoutLayout) checkoutLayout.hidden = true;
        if (checkoutEmpty) checkoutEmpty.hidden = false;
        if (checkoutSuccess) checkoutSuccess.hidden = true;
    }

    function initializeCheckout() {
        cartItems = getCart().filter(item => {
            return getProductById(item.id) && item.quantity > 0;
        });

        if (cartItems.length === 0) {
            showEmptyCart();
            return;
        }

        if (checkoutLayout) checkoutLayout.hidden = false;
        if (checkoutEmpty) checkoutEmpty.hidden = true;
        if (checkoutSuccess) checkoutSuccess.hidden = true;

        renderOrderItems();
        updateOrderSummary();
    }

    function showSuccess() {
        if (checkoutLayout) checkoutLayout.hidden = true;
        if (checkoutEmpty) checkoutEmpty.hidden = true;
        if (checkoutSuccess) checkoutSuccess.hidden = false;

        if (successMessage) {
            successMessage.textContent =
                "Your demo order has been placed successfully. No payment has been processed.";
        }

        cartItems = [];
        saveCart([]);
        updateCartCount();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    // Update totals when shipping method changes
    document.querySelectorAll('input[name="shipping"]').forEach(input => {
        input.addEventListener("change", updateOrderSummary);
    });

    // Handle checkout submission
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", event => {
            event.preventDefault();

            if (cartItems.length === 0) {
                showEmptyCart();
                return;
            }

            if (!checkoutForm.checkValidity()) {
                checkoutForm.reportValidity();
                return;
            }

            showSuccess();
        });
    }

    initializeCheckout();
});
