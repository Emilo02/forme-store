
/* =========================================
   FORME — PRODUCT PAGE
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initProductPage();
});

function initProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = Number(urlParams.get("id"));

    const product = getProductById(productId);

    if (!product) {
        showProductError();
        return;
    }

    renderProduct(product);
    initProductGallery(product);
    initProductVariants(product);
    initQuantitySelector();
    initProductCart(product);
    renderRelatedProducts(product);
}

/* =========================================
   PRODUCT RENDERING
========================================= */

function renderProduct(product) {
    document.title = `${product.name} — FORME`;

    document.getElementById("breadcrumb-product").textContent =
        product.name.toUpperCase();

    document.getElementById("product-category").textContent =
        product.category.toUpperCase();

    document.getElementById("product-name").textContent =
        product.name;

    document.getElementById("product-price").textContent =
        formatPrice(product.price);

    document.getElementById("product-description").textContent =
        product.description;

    document.getElementById("product-material").textContent =
        product.material;

    document.getElementById("product-dimensions").textContent =
        product.dimensions;

    document.getElementById("product-colour").textContent =
        product.color;

    const mainImage = document.getElementById("product-main-image");

    mainImage.src = product.images[0];
    mainImage.alt = product.name;

    mainImage.onerror = () => {
        mainImage.style.opacity = "0";
    };
}

/* =========================================
   PRODUCT GALLERY
========================================= */

function initProductGallery(product) {
    const mainImage = document.getElementById("product-main-image");
    const thumbnailsContainer = document.getElementById("product-thumbnails");

    thumbnailsContainer.innerHTML = product.images.map((image, index) => `
        <button
            class="product-thumbnail ${index === 0 ? "active" : ""}"
            type="button"
            data-image-index="${index}"
            aria-label="View product image ${index + 1}"
            aria-pressed="${index === 0}"
        >
            <img
                src="${image}"
                alt="${product.name} — image ${index + 1}"
                loading="lazy"
            >
        </button>
    `).join("");

    thumbnailsContainer.querySelectorAll(".product-thumbnail").forEach(button => {
        button.addEventListener("click", () => {
            const index = Number(button.dataset.imageIndex);

            mainImage.style.opacity = "0";

            setTimeout(() => {
                mainImage.src = product.images[index];
                mainImage.style.opacity = "1";
            }, 150);

            thumbnailsContainer.querySelectorAll(".product-thumbnail").forEach(
                thumbnail => {
                    const isActive = thumbnail === button;

                    thumbnail.classList.toggle("active", isActive);
                    thumbnail.setAttribute("aria-pressed", String(isActive));
                }
            );
        });
    });
}

/* =========================================
   PRODUCT VARIANTS
========================================= */

function initProductVariants(product) {
    const variantSelect = document.getElementById("product-variant");
    const colourElement = document.getElementById("product-colour");

    // Generate available product variants
    variantSelect.innerHTML = product.variants.map(variant => `
        <option value="${variant}">
            ${variant}
        </option>
    `).join("");

    // Set the initially selected colour
    colourElement.textContent = variantSelect.value;

    // Update the displayed colour whenever the variant changes
    variantSelect.addEventListener("change", () => {
        colourElement.textContent = variantSelect.value;
    });
}


/* =========================================
   QUANTITY SELECTOR
========================================= */

function initQuantitySelector() {
    const quantityInput = document.getElementById("product-quantity");
    const minusButton = document.getElementById("quantity-minus");
    const plusButton = document.getElementById("quantity-plus");

    function updateQuantity(value) {
        const quantity = Number(value);

        if (!Number.isFinite(quantity)) {
            quantityInput.value = 1;
            return;
        }

        quantityInput.value = Math.min(99, Math.max(1, Math.floor(quantity)));
    }

    minusButton.addEventListener("click", () => {
        updateQuantity(Number(quantityInput.value) - 1);
    });

    plusButton.addEventListener("click", () => {
        updateQuantity(Number(quantityInput.value) + 1);
    });

    quantityInput.addEventListener("change", () => {
        updateQuantity(quantityInput.value);
    });

    quantityInput.addEventListener("blur", () => {
        updateQuantity(quantityInput.value);
    });
}

/* =========================================
   ADD TO CART
========================================= */

function initProductCart(product) {
    const addButton = document.getElementById("product-add-to-cart");
    const quantityInput = document.getElementById("product-quantity");
    const variantSelect = document.getElementById("product-variant");
    const feedback = document.getElementById("product-feedback");

    addButton.addEventListener("click", () => {
        const quantity = Math.min(
            99,
            Math.max(1, Math.floor(Number(quantityInput.value) || 1))
        );

        const variant = variantSelect.value;

        addToCart(product.id, quantity, variant);

        feedback.textContent =
            `${quantity} × ${product.name} added to your bag.`;

        addButton.textContent = "ADDED TO BAG";
        addButton.disabled = true;

        setTimeout(() => {
            addButton.textContent = "ADD TO BAG";
            addButton.disabled = false;
        }, 1500);
    });
}

/* =========================================
   RELATED PRODUCTS
========================================= */

function renderRelatedProducts(currentProduct) {
    const relatedContainer = document.getElementById("related-products");

    const relatedProducts = products
        .filter(product =>
            product.id !== currentProduct.id &&
            product.category === currentProduct.category
        )
        .slice(0, 3);

    const fallbackProducts = products
        .filter(product =>
            product.id !== currentProduct.id &&
            !relatedProducts.includes(product)
        )
        .slice(0, 3 - relatedProducts.length);

    const displayedProducts = [
        ...relatedProducts,
        ...fallbackProducts
    ];

    relatedContainer.innerHTML = displayedProducts.map(product => `
        <article class="product-card">

            <div class="product-card-image">

                <a href="product.html?id=${product.id}"
                    aria-label="View ${product.name}">
                    <img
                        src="${product.images[0]}"
                        alt="${product.name}"
                        loading="lazy"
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

    relatedContainer.querySelectorAll(".add-to-cart").forEach(button => {
        button.addEventListener("click", () => {
            const productId = Number(button.dataset.productId);

            addToCart(productId);

            button.textContent = "ADDED";
            button.disabled = true;

            setTimeout(() => {
                button.textContent = "ADD TO BAG";
                button.disabled = false;
            }, 1200);
        });
    });
}

/* =========================================
   INVALID PRODUCT
========================================= */

function showProductError() {
    const main = document.querySelector("main");

    main.innerHTML = `
        <section class="shop-empty-state">
            <h1>Product not found</h1>
            <p>
                The product you're looking for doesn't exist
                or may no longer be available.
            </p>
            <a href="shop.html" class="button button-primary">
                BACK TO SHOP
            </a>
        </section>
    `;

    document.title = "Product Not Found — FORME";
}