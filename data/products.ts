import type {
    Product,
    ProductCategory,
    ProductGender,
} from "@/types/product";

export const products: Product[] = [
    {
        id: 1,
        name: "Essential Oversized T-Shirt",
        slug: "essential-oversized-t-shirt",
        description:
            "A refined everyday essential crafted from premium heavyweight cotton. Designed with a relaxed oversized silhouette for effortless styling.",
        category: "T-Shirts",
        gender: "Unisex",
        price: 45,
        images: [
            "/images/products/product-1.webp",
            "/images/products/product-1-2.webp",
        ],
        thumbnail: "/images/products/product-1.webp",
        colors: [
            { name: "Black", hex: "#111111" },
            { name: "White", hex: "#F5F5F5" },
            { name: "Stone", hex: "#B7B0A5" },
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        stock: 120,
        isNew: true,
        isFeatured: true,
        isBestSeller: true,
        isOnSale: false,
        rating: 4.8,
        reviewsCount: 124,
        tags: ["oversized", "cotton", "minimal", "essential"],
        createdAt: "2026-12-10",
    },
    {
        id: 2,
        name: "Classic Tailored Jacket",
        slug: "classic-tailored-jacket",
        description:
            "A timeless tailored jacket featuring clean lines, premium construction and a sophisticated modern fit.",
        category: "Jackets",
        gender: "Men",
        price: 120,
        images: ["/images/products/product-2.webp"],
        thumbnail: "/images/products/product-2.webp",
        colors: [
            { name: "Black", hex: "#111111" },
            { name: "Charcoal", hex: "#414141" },
        ],
        sizes: ["S", "M", "L", "XL"],
        stock: 35,
        isNew: false,
        isFeatured: true,
        isBestSeller: true,
        isOnSale: false,
        rating: 4.9,
        reviewsCount: 86,
        tags: ["jacket", "tailored", "formal", "classic"],
        createdAt: "2026-11-25",
    },
    {
        id: 3,
        name: "Minimalist Wool Coat",
        slug: "minimalist-wool-coat",
        description:
            "An elegant wool-blend coat with a minimalist silhouette, designed to bring warmth and understated luxury to colder days.",
        category: "Coats",
        gender: "Women",
        price: 189,
        oldPrice: 220,
        images: ["/images/products/product-3.webp"],
        thumbnail: "/images/products/product-3.webp",
        colors: [
            { name: "Camel", hex: "#B69A78" },
            { name: "Black", hex: "#111111" },
            { name: "Grey", hex: "#858585" },
        ],
        sizes: ["XS", "S", "M", "L"],
        stock: 18,
        isNew: true,
        isFeatured: true,
        isBestSeller: false,
        isOnSale: true,
        rating: 4.7,
        reviewsCount: 52,
        tags: ["wool", "coat", "winter", "minimalist"],
        createdAt: "2026-12-14",
    },
    {
        id: 4,
        name: "Premium Cotton Hoodie",
        slug: "premium-cotton-hoodie",
        description:
            "A premium heavyweight cotton hoodie with a relaxed fit, soft brushed interior and refined everyday details.",
        category: "Hoodies",
        gender: "Unisex",
        price: 95,
        images: ["/images/products/product-4.webp"],
        thumbnail: "/images/products/product-4.webp",
        colors: [
            { name: "Black", hex: "#111111" },
            { name: "Cream", hex: "#E8E1D5" },
            { name: "Grey", hex: "#929292" },
        ],
        sizes: ["S", "M", "L", "XL"],
        stock: 64,
        isNew: true,
        isFeatured: false,
        isBestSeller: true,
        isOnSale: false,
        rating: 4.6,
        reviewsCount: 93,
        tags: ["hoodie", "cotton", "casual", "streetwear"],
        createdAt: "2026-12-12",
    },
    {
        id: 5,
        name: "Relaxed Fit Trousers",
        slug: "relaxed-fit-trousers",
        description:
            "Contemporary relaxed-fit trousers made for everyday versatility, featuring a clean shape and comfortable construction.",
        category: "Trousers",
        gender: "Men",
        price: 95,
        images: ["/images/products/product-10.webp"],
        thumbnail: "/images/products/product-10.webp",
        colors: [
            { name: "Black", hex: "#111111" },
            { name: "Beige", hex: "#C9B99F" },
        ],
        sizes: ["28", "30", "32", "34", "36"],
        stock: 42,
        isNew: false,
        isFeatured: true,
        isBestSeller: false,
        isOnSale: false,
        rating: 4.5,
        reviewsCount: 41,
        tags: ["trousers", "relaxed", "casual", "minimal"],
        createdAt: "2026-11-18",
    },
    {
        id: 6,
        name: "Classic Leather Jacket",
        slug: "classic-leather-jacket",
        description:
            "A statement leather jacket with a timeless silhouette, premium texture and carefully finished details.",
        category: "Jackets",
        gender: "Unisex",
        price: 239,
        oldPrice: 280,
        images: ["/images/products/product-11.webp"],
        thumbnail: "/images/products/product-11.webp",
        colors: [
            { name: "Black", hex: "#111111" },
            { name: "Brown", hex: "#68452F" },
        ],
        sizes: ["S", "M", "L", "XL"],
        stock: 12,
        isNew: false,
        isFeatured: true,
        isBestSeller: false,
        isOnSale: true,
        rating: 4.9,
        reviewsCount: 67,
        tags: ["leather", "jacket", "outerwear", "premium"],
        createdAt: "2026-10-30",
    },
    {
        id: 7,
        name: "Oversized Wool Sweater",
        slug: "oversized-wool-sweater",
        description:
            "A soft wool-blend sweater with an oversized silhouette, subtle texture and a comfortable premium feel.",
        category: "Sweaters",
        gender: "Women",
        price: 120,
        images: ["/images/products/product-9.webp"],
        thumbnail: "/images/products/product-9.webp",
        colors: [
            { name: "Ivory", hex: "#EAE4D9" },
            { name: "Black", hex: "#111111" },
            { name: "Brown", hex: "#74543F" },
        ],
        sizes: ["XS", "S", "M", "L"],
        stock: 28,
        isNew: true,
        isFeatured: false,
        isBestSeller: false,
        isOnSale: false,
        rating: 4.8,
        reviewsCount: 34,
        tags: ["sweater", "wool", "oversized", "winter"],
        createdAt: "2026-12-16",
    },
    {
        id: 8,
        name: "Minimal Cotton Shirt",
        slug: "minimal-cotton-shirt",
        description:
            "A versatile cotton shirt with a crisp finish and relaxed modern proportions. An effortless addition to any wardrobe.",
        category: "Shirts",
        gender: "Women",
        price: 68,
        images: ["/images/products/product-13.webp"],
        thumbnail: "/images/products/product-13.webp",
        colors: [
            { name: "White", hex: "#F5F5F5" },
            { name: "Blue", hex: "#899FB4" },
        ],
        sizes: ["XS", "S", "M", "L", "XL"],
        stock: 55,
        isNew: false,
        isFeatured: false,
        isBestSeller: true,
        isOnSale: false,
        rating: 4.6,
        reviewsCount: 58,
        tags: ["shirt", "cotton", "minimal", "casual"],
        createdAt: "2026-11-12",
    },
    {
        id: 9,
        name: "Structured Everyday Cap",
        slug: "structured-everyday-cap",
        description:
            "A clean structured cap with subtle branding and an adjustable fit, designed for everyday wear.",
        category: "Accessories",
        gender: "Unisex",
        price: 35,
        images: ["/images/products/product-15.webp"],
        thumbnail: "/images/products/product-15.webp",
        colors: [
            { name: "Black", hex: "#111111" },
            { name: "Cream", hex: "#E8E1D5" },
        ],
        sizes: ["One Size"],
        stock: 90,
        isNew: false,
        isFeatured: false,
        isBestSeller: false,
        isOnSale: false,
        rating: 4.4,
        reviewsCount: 29,
        tags: ["cap", "accessory", "minimal", "everyday"],
        createdAt: "2026-10-20",
    },
    {
        id: 10,
        name: "Essential Heavyweight Hoodie",
        slug: "essential-heavyweight-hoodie",
        description:
            "A relaxed heavyweight hoodie with a premium cotton construction and understated NOIR-inspired styling.",
        category: "Hoodies",
        gender: "Unisex",
        price: 110,
        oldPrice: 135,
        images: ["/images/products/product-12.webp"],
        thumbnail: "/images/products/product-12.webp",
        colors: [
            { name: "Black", hex: "#111111" },
            { name: "Grey", hex: "#929292" },
        ],
        sizes: ["S", "M", "L", "XL"],
        stock: 0,
        isNew: false,
        isFeatured: true,
        isBestSeller: false,
        isOnSale: true,
        rating: 4.7,
        reviewsCount: 72,
        tags: ["hoodie", "heavyweight", "cotton", "oversized"],
        createdAt: "2026-11-05",
    },
];

// Product Helpers

export const getProductById = (id: number) =>
    products.find((product) => product.id === id);

export const getProductBySlug = (slug: string) =>
    products.find((product) => product.slug === slug);

export const getFeaturedProducts = () =>
    products.filter(
        (product) => product.isFeatured && product.stock > 0
    );

export const getNewArrivals = () =>
    products.filter(
        (product) => product.isNew && product.stock > 0
    );

export const getBestSellers = () =>
    products.filter(
        (product) => product.isBestSeller && product.stock > 0
    );

export const getSaleProducts = () =>
    products.filter(
        (product) => product.isOnSale && product.stock > 0
    );

export const getProductsByCategory = (category: ProductCategory) =>
    products.filter(
        (product) => product.category === category && product.stock > 0
    );

export const getProductsByGender = (gender: Exclude<ProductGender, "Unisex">) =>
    products.filter(
        (product) =>
            (product.gender === gender || product.gender === "Unisex") &&
            product.stock > 0
    );

export const searchProducts = (query: string) => {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) return [];

    return products.filter((product) => {
        const searchableContent = [
            product.name,
            product.category,
            product.description,
            product.gender,
            ...product.tags,
        ]
            .join(" ")
            .toLowerCase();

        return searchableContent.includes(normalizedQuery);
    });
};

export const formatPrice = (price: number) =>
    new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 0,
    }).format(price);