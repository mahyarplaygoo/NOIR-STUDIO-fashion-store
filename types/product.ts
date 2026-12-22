export type ProductCategory =
    | "T-Shirts"
    | "Shirts"
    | "Hoodies"
    | "Sweaters"
    | "Outerwear"
    | "Jackets"
    | "Coats"
    | "Trousers"
    | "Accessories";

export type ProductGender = "Men" | "Women" | "Unisex";

export interface ProductColor {
    name: string;
    hex: string;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    category: ProductCategory;
    gender: ProductGender;
    price: number;
    oldPrice?: number;
    images: string[];
    thumbnail: string;
    colors: ProductColor[];
    sizes: string[];
    stock: number;
    isNew: boolean;
    isFeatured: boolean;
    isBestSeller: boolean;
    isOnSale: boolean;
    rating: number;
    reviewsCount: number;
    tags: string[];
    createdAt: string;
}