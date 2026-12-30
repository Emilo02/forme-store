
/* =========================================
   FORME — SHOP FUNCTIONALITY
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    initShop();
});

function initShop() {
    const productGrid = document.getElementById("shop-product-grid");

    if (!productGrid || typeof products === "undefined") return;

    const searchInput = document.getElementById("shop-search");
    const sortSelect = document.getElementById("sort-products");
    const productCount = document.getElementById("product-count");
    const activeCategoryLabel = document.getElementById("active-category-label");
    const emptyState = document.getElementById("shop-empty-state");
    const resetButton = document.getElementById("reset-shop");
    const filterButtons = document.querySelectorAll(".filter-button");

    let activeCategory = "all";
    let searchQuery = "";
    let sortOrder = "featured";

    /* =====================================
       URL CATEGORY
    ===================================== */

    const urlParams = new URLSearchParams(window.location.search);
    const requestedCategory = urlParams.get("category");

    const validCategories = ["all", "furniture", "lighting", "objects"];

    if (validCategories.includes(requestedCategory)) {
        activeCategory = requestedCategory;
    }

    /* =====================================
       FILTER BUTTONS
    ===================================== */

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            activeCategory = button.dataset.category;

            filterButtons.forEach(filter => {
                const isActive = filter === button;

                filter.classList.toggle("active", isActive);
                filter.setAttribute("aria-pressed", String(isActive));
            });

            updateURL();
            renderShopProducts();
        });
    });

    /* =====================================
       SEARCH
    ===================================== */

    searchInput.addEventListener("input", () => {
        searchQuery = searchInput.value.trim().toLowerCase();
        renderShopProducts();
    });

    /* =====================================
       SORTING
    ===================================== */

    sortSelect.addEventListener("change", () => {
        sortOrder = sortSelect.value;
        renderShopProducts();
    });

    /* =====================================
       RESET FILTERS
    ===================================== */

    resetButton.addEventListener("click", () => {
        activeCategory = "all";
        searchQuery = "";
        sortOrder = "featured";

        searchInput.value = "";
        sortSelect.value = "featured";

        updateFilterButtons();
        updateURL();
        renderShopProducts();
    });

    /* =====================================
       UPDATE URL
    ===================================== */

    function updateURL() {
        const url = new URL(window.location.href);

        if (activeCategory === "all") {
            url.searchParams.delete("category");
        } else {
            url.searchParams.set("category", activeCategory);
        }

        window.history.replaceState({}, "", url);
    }

    /* =====================================
       UPDATE FILTER BUTTONS
    ===================================== */

    function updateFilterButtons() {
        filterButtons.forEach(button => {
            const isActive = button.dataset.category === activeCategory;

            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    }

    /* =====================================
       FILTER AND SORT PRODUCTS
    ===================================== */

    function getFilteredProducts() {
        let filteredProducts = [...products];

        if (activeCategory !== "all") {
            filteredProducts = filteredProducts.filter(
                product => product.category === activeCategory
            );
        }

        if (searchQuery) {
            filteredProducts = filteredProducts.filter(product => {
                const searchableText = [
                    product.name,
                    product.description,
                    product.category,
                    product.material,
                    product.color
                ].join(" ").toLowerCase();

                return searchableText.includes(searchQuery);
            });
        }

        switch (sortOrder) {
            case "price-low":
                filteredProducts.sort((a, b) => a.price - b.price);
                break;

            case "price-high":
                filteredProducts.sort((a, b) => b.price - a.price);
                break;

            case "name":
                filteredProducts.sort((a, b) =>
                    a.name.localeCompare(b.name)
                );
                break;

            case "featured":
            default:
                filteredProducts.sort((a, b) =>
                    Number(b.featured) - Number(a.featured)
                );
                break;
        }

        return filteredProducts;
    }

    /* =====================================
       RENDER PRODUCTS
    ===================================== */

    function renderShopProducts() {
        const filteredProducts = getFilteredProducts();

        productCount.textContent =
            `${filteredProducts.length} ${filteredProducts.length === 1 ? "PRODUCT" : "PRODUCTS"}`;

        const categoryNames = {
            all: "all products",
            furniture: "furniture",
            lighting: "lighting",
            objects: "objects"
        };

        activeCategoryLabel.textContent =
            `Showing ${categoryNames[activeCategory]}`;

        if (filteredProducts.length === 0) {
            productGrid.innerHTML = "";
            emptyState.hidden = false;
            return;
        }

        emptyState.hidden = true;

        productGrid.innerHTML = filteredProducts.map(product => `
            <article class="product-card">

                <div class="product-card-image">

                    <a
                        href="product.html?id=${product.id}"
                        aria-label="View ${product.name}"
                    >
                        <img
                            src="${product.images[0]}"
                            alt="${product.name}"
                            loading="lazy"
                            onerror="this.style.opacity='0'"
                        >
                    </a>

                    ${product.badge ? `
                        <span class="product-badge">
                            ${product.badge}
                        </span>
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

        /* ADD TO CART */

        productGrid.querySelectorAll(".add-to-cart").forEach(button => {
            button.addEventListener("click", () => {
                const productId = Number(button.dataset.productId);

                addToCart(productId);

                const originalText = button.textContent;
                button.textContent = "ADDED";
                button.disabled = true;

                setTimeout(() => {
                    button.textContent = originalText;
                    button.disabled = false;
                }, 1200);
            });
        });
    }

    /* =====================================
       INITIAL RENDER
    ===================================== */

    updateFilterButtons();
    renderShopProducts();
}