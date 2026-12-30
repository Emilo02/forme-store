
/* =========================================
   FORME — PRODUCT DATABASE
========================================= */

const products = [
    {
        id: 1,
        name: "Forma Lounge Chair",
        category: "furniture",
        price: 1290,
        oldPrice: null,
        description: "A sculptural lounge chair designed to bring comfort and quiet elegance into contemporary interiors.",
        material: "Solid oak, textured upholstery",
        dimensions: "W 78 × D 82 × H 76 cm",
        color: "Natural Beige",
        badge: "BESTSELLER",
        images: [
            "images/forma-lounge-chair-1.webp",
            "images/forma-lounge-chair-2.webp"
        ],
        featured: true,
        variants: ["Natural Beige", "Warm Grey", "Olive"]
    },
    {
        id: 2,
        name: "Arc Floor Lamp",
        category: "lighting",
        price: 890,
        oldPrice: null,
        description: "A refined floor lamp with a soft architectural silhouette and warm ambient lighting.",
        material: "Powder-coated metal",
        dimensions: "W 35 × D 35 × H 165 cm",
        color: "Matte Black",
        badge: "NEW",
        images: [
            "images/arc-floor-lamp-1.webp",
            "images/arc-floor-lamp-2.webp"
        ],
        featured: true,
        variants: ["Matte Black", "Warm White"]
    },
    {
        id: 3,
        name: "Sculptural Coffee Table",
        category: "furniture",
        price: 1590,
        oldPrice: null,
        description: "A minimal coffee table defined by balanced proportions and a distinctive sculptural base.",
        material: "Solid oak",
        dimensions: "W 110 × D 60 × H 38 cm",
        color: "Natural Oak",
        badge: null,
        images: [
            "images/sculptural-coffee-table-1.webp",
            "images/sculptural-coffee-table-2.webp"
        ],
        featured: true,
        variants: ["Natural Oak", "Dark Walnut"]
    },
    {
        id: 4,
        name: "Terra Ceramic Vase",
        category: "objects",
        price: 240,
        oldPrice: null,
        description: "A handcrafted ceramic vase with an organic shape and subtle tactile finish.",
        material: "Hand-finished ceramic",
        dimensions: "Ø 18 × H 28 cm",
        color: "Sand",
        badge: null,
        images: [
            "images/terra-ceramic-vase-1.webp",
            "images/terra-ceramic-vase-2.webp"
        ],
        featured: true,
        variants: ["Sand", "Chalk", "Terracotta"]
    },
    {
        id: 5,
        name: "Linea Dining Chair",
        category: "furniture",
        price: 690,
        oldPrice: null,
        description: "A timeless dining chair combining clean lines, natural materials and everyday comfort.",
        material: "Solid ash wood, upholstered seat",
        dimensions: "W 48 × D 52 × H 79 cm",
        color: "Natural Ash",
        badge: null,
        images: [
            "images/linea-dining-chair-1.webp",
            "images/linea-dining-chair-2.webp"
        ],
        featured: true,
        variants: ["Natural Ash", "Black Ash"]
    },
    {
        id: 6,
        name: "Forma Pendant Light",
        category: "lighting",
        price: 760,
        oldPrice: null,
        description: "A contemporary pendant light that creates a warm and atmospheric focal point.",
        material: "Brushed aluminium",
        dimensions: "Ø 42 × H 24 cm",
        color: "Brushed Brass",
        badge: "NEW",
        images: [
            "images/forma-pendant-light-1.webp",
            "images/forma-pendant-light-2.webp"
        ],
        featured: true,
        variants: ["Brushed Brass", "Matte Black"]
    },
    {
        id: 7,
        name: "Organic Stoneware Bowl",
        category: "objects",
        price: 180,
        oldPrice: null,
        description: "An understated stoneware bowl with an organic silhouette and natural matte glaze.",
        material: "Stoneware",
        dimensions: "Ø 24 × H 8 cm",
        color: "Warm White",
        badge: null,
        images: [
            "images/organic-stoneware-bowl-1.webp",
            "images/organic-stoneware-bowl-2.webp"
        ],
        featured: false,
        variants: ["Warm White", "Sand", "Charcoal"]
    },
    {
        id: 8,
        name: "Minimal Side Table",
        category: "furniture",
        price: 540,
        oldPrice: null,
        description: "A compact side table designed for versatile use in living spaces and bedrooms.",
        material: "Solid oak",
        dimensions: "Ø 42 × H 48 cm",
        color: "Natural Oak",
        badge: null,
        images: [
            "images/minimal-side-table-1.webp",
            "images/minimal-side-table-2.webp"
        ],
        featured: false,
        variants: ["Natural Oak", "Dark Walnut"]
    },
    {
        id: 9,
        name: "Linen Table Lamp",
        category: "lighting",
        price: 420,
        oldPrice: null,
        description: "A soft, ambient table lamp combining a natural linen shade with a minimal base.",
        material: "Linen, ceramic",
        dimensions: "Ø 28 × H 45 cm",
        color: "Natural Linen",
        badge: null,
        images: [
            "images/linen-table-lamp-1.webp",
            "images/linen-table-lamp-2.webp"
        ],
        featured: false,
        variants: ["Natural Linen", "Warm Grey"]
    },
    {
        id: 10,
        name: "Abstract Decorative Object",
        category: "objects",
        price: 320,
        oldPrice: null,
        description: "A distinctive decorative object inspired by natural forms and contemporary sculpture.",
        material: "Cast resin",
        dimensions: "W 20 × D 12 × H 30 cm",
        color: "Stone",
        badge: null,
        images: [
            "images/abstract-decorative-object-1.webp",
            "images/abstract-decorative-object-2.webp"
        ],
        featured: false,
        variants: ["Stone", "Dark Brown"]
    },
    {
        id: 11,
        name: "Modular Bookshelf",
        category: "furniture",
        price: 1890,
        oldPrice: null,
        description: "A versatile modular bookshelf with a clean architectural structure.",
        material: "Oak veneer, steel",
        dimensions: "W 100 × D 32 × H 180 cm",
        color: "Natural Oak",
        badge: null,
        images: [
            "images/modular-bookshelf-1.webp",
            "images/modular-bookshelf-2.webp"
        ],
        featured: false,
        variants: ["Natural Oak", "Black"]
    },
    {
        id: 12,
        name: "Soft Form Cushion",
        category: "objects",
        price: 160,
        oldPrice: null,
        description: "A tactile decorative cushion made to add warmth and texture to any living space.",
        material: "Linen, cotton",
        dimensions: "45 × 45 cm",
        color: "Warm Beige",
        badge: null,
        images: [
            "images/soft-form-cushion-1.webp",
            "images/soft-form-cushion-2.webp"
        ],
        featured: false,
        variants: ["Warm Beige", "Olive", "Charcoal"]
    }
];

/* =========================================
   PRODUCT HELPERS
========================================= */

function getProductById(id) {
    return products.find(product => product.id === Number(id));
}

function getFeaturedProducts() {
    return products.filter(product => product.featured);
}

function getProductsByCategory(category) {
    if (!category || category === "all") {
        return products;
    }

    return products.filter(product => product.category === category);
}

function formatPrice(price) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "EUR",
        maximumFractionDigits: 2
    }).format(price);
}
