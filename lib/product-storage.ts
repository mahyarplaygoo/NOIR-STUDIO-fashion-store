import type { Product } from "@/types/product";

const CART_KEY = "noir-cart";
const WISHLIST_KEY = "noir-wishlist";

export interface CartItem {
    productId: number;
    slug: string;
    name: string;
    price: number;
    image: string;
    color: string;
    size: string;
    quantity: number;
}

interface AddToCartParams {
    product: Product;
    color: string;
    size: string;
    quantity: number;
}

interface AddToCartResult {
    success: boolean;
    message: string;
}

function isBrowser() {
    return typeof window !== "undefined";
}

function readStorage<T>(key: string, fallback: T): T {
    if (!isBrowser()) return fallback;

    try {
        const value = localStorage.getItem(key);

        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

function writeStorage<T>(key: string, value: T) {
    if (!isBrowser()) return;

    localStorage.setItem(key, JSON.stringify(value));
}

export function getCart(): CartItem[] {
    return readStorage<CartItem[]>(CART_KEY, []);
}

export function addToCart({
    product,
    color,
    size,
    quantity,
}: AddToCartParams): AddToCartResult {
    if (!isBrowser()) {
        return {
            success: false,
            message: "Unable to access your shopping bag",
        };
    }

    const cart = getCart();

    const existingIndex = cart.findIndex(
        (item) =>
            item.productId === product.id &&
            item.color === color &&
            item.size === size
    );

    const existingQuantity =
        existingIndex >= 0 ? cart[existingIndex].quantity : 0;

    if (existingQuantity + quantity > product.stock) {
        return {
            success: false,
            message: `Only ${product.stock} items are available`,
        };
    }

    if (existingIndex >= 0) {
        cart[existingIndex] = {
            ...cart[existingIndex],
            quantity: existingQuantity + quantity,
        };
    } else {
        cart.push({
            productId: product.id,
            slug: product.slug,
            name: product.name,
            price: product.price,
            image: product.thumbnail || product.images[0],
            color,
            size,
            quantity,
        });
    }

    writeStorage(CART_KEY, cart);

    return {
        success: true,
        message: "Product added to your bag",
    };
}

export function removeFromCart(
    productId: number,
    color: string,
    size: string
) {
    const updated = getCart().filter(
        (item) =>
            !(
                item.productId === productId &&
                item.color === color &&
                item.size === size
            )
    );

    writeStorage(CART_KEY, updated);

    return updated;
}

export function updateCartQuantity(
    productId: number,
    color: string,
    size: string,
    quantity: number
) {
    const updated = getCart()
        .map((item) => {
            if (
                item.productId === productId &&
                item.color === color &&
                item.size === size
            ) {
                return {
                    ...item,
                    quantity,
                };
            }

            return item;
        })
        .filter((item) => item.quantity > 0);

    writeStorage(CART_KEY, updated);

    return updated;
}

export function clearCart() {
    writeStorage(CART_KEY, []);
}

export function getWishlist(): number[] {
    return readStorage<number[]>(WISHLIST_KEY, []);
}

export function isInWishlist(productId: number): boolean {
    return getWishlist().includes(productId);
}

export function toggleWishlist(productId: number): boolean {
    const wishlist = getWishlist();

    const exists = wishlist.includes(productId);

    const updated = exists
        ? wishlist.filter((id) => id !== productId)
        : [...wishlist, productId];

    writeStorage(WISHLIST_KEY, updated);

    return !exists;
}