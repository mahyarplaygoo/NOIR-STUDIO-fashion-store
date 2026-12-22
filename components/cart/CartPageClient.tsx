"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import { getCart, removeFromCart, updateCartQuantity } from "@/lib/product-storage";

import type { CartItem } from "@/lib/product-storage";

import CartHeader from "@/components/cart/CartHeader";
import CartItemCard from "@/components/cart/CartItemCard";
import CartShippingProgress from "@/components/cart/CartShippingProgress";
import CartOrderSummary from "@/components/cart/CartOrderSummary";
import CartEmptyState from "@/components/cart/CartEmptyState";
import CartEditorialFooter from "@/components/cart/CartEditorialFooter";

const FREE_SHIPPING_LIMIT = 150;
const SHIPPING_COST = 12;

function getItemKey(item: CartItem) {
    return `${item.productId}-${item.color}-${item.size}`;
}

export default function CartPageClient() {
    const [items, setItems] = useState<CartItem[]>([]);
    const [mounted, setMounted] = useState(false);
    const [removingItem, setRemovingItem] = useState<string | null>(null);

    const reduceMotion = useReducedMotion();

    const syncCart = useCallback(() => {
        setItems(getCart());
    }, []);

    useEffect(() => {
        setMounted(true);
        syncCart();

        const handleUpdate = () => syncCart();

        window.addEventListener("noir-cart-updated", handleUpdate);
        window.addEventListener("storage", handleUpdate);

        return () => {
            window.removeEventListener("noir-cart-updated", handleUpdate);
            window.removeEventListener("storage", handleUpdate);
        };
    }, [syncCart]);

    const subtotal = useMemo(() => {
        return items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    }, [items]);

    const totalItems = useMemo(() => {
        return items.reduce(
            (total, item) => total + item.quantity,
            0
        );
    }, [items]);

    const shipping = subtotal >= FREE_SHIPPING_LIMIT
        ? 0
        : SHIPPING_COST;

    const total = subtotal + shipping;

    const handleQuantityChange = useCallback(
        (item: CartItem, amount: number) => {
            const newQuantity = item.quantity + amount;

            if (newQuantity < 1) return;

            updateCartQuantity(
                item.productId,
                item.color,
                item.size,
                newQuantity
            );

            syncCart();

            window.dispatchEvent(new Event("noir-cart-updated"));
        },
        [syncCart]
    );

    const handleRemove = useCallback(
        (item: CartItem) => {
            const key = getItemKey(item);

            if (removingItem) return;

            setRemovingItem(key);

            window.setTimeout(() => {
                removeFromCart(
                    item.productId,
                    item.color,
                    item.size
                );

                syncCart();

                window.dispatchEvent(new Event("noir-cart-updated"));

                setRemovingItem(null);
            }, reduceMotion ? 0 : 260);
        },
        [removingItem, reduceMotion, syncCart]
    );

    const handleClearCart = useCallback(() => {
        items.forEach((item) => {
            removeFromCart(
                item.productId,
                item.color,
                item.size
            );
        });

        syncCart();

        window.dispatchEvent(new Event("noir-cart-updated"));
    }, [items, syncCart]);

    if (!mounted) {
        return (
            <div className="min-h-[80vh] bg-white">
                <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
                    <div className="h-4 w-32 animate-pulse bg-neutral-100" />

                    <div className="mt-12 h-20 w-72 animate-pulse bg-neutral-100" />

                    <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_390px]">
                        <div className="h-80 animate-pulse bg-neutral-50" />
                        <div className="h-96 animate-pulse bg-neutral-50" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen overflow-hidden bg-white text-black">

            {/* Header */}
            <CartHeader totalItems={totalItems} />

            <AnimatePresence mode="wait">
                {items.length === 0 ? (
                    <motion.div
                        key="empty-cart"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -15 }}
                        transition={{ duration: 0.35 }}
                    >
                        <CartEmptyState />
                    </motion.div>
                ) : (
                    <motion.div
                        key="filled-cart"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35 }}
                    >
                        <div className="mx-auto max-w-[1440px] px-5 pt-9 sm:px-8 lg:px-12 lg:pt-12">

                            <CartShippingProgress subtotal={subtotal} />

                        </div>

                        {/* Main Content */}
                        <section className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12 lg:py-16">

                            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_390px] lg:gap-16">

                                {/* Items */}
                                <div>
                                    <div className="mb-7 hidden grid-cols-[1fr_130px_100px] border-b border-neutral-200 pb-4 text-[8px] font-semibold uppercase tracking-[0.2em] text-neutral-400 sm:grid">
                                        <span>Selected products</span>
                                        <span className="text-center">Quantity</span>
                                        <span className="text-right">Total</span>
                                    </div>

                                    <AnimatePresence mode="popLayout">
                                        {items.map((item, index) => (
                                            <CartItemCard
                                                key={getItemKey(item)}
                                                item={item}
                                                index={index}
                                                onQuantityChange={handleQuantityChange}
                                                onRemove={handleRemove}
                                                isRemoving={
                                                    removingItem === getItemKey(item)
                                                }
                                            />
                                        ))}
                                    </AnimatePresence>

                                    {/* Bottom Actions */}
                                    <div className="flex flex-wrap items-center justify-between gap-5 border-t border-neutral-200 pt-7">

                                        <a
                                            href="/shop"
                                            className="group flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.16em] transition-colors hover:text-neutral-500"
                                        >
                                            <span className="transition-transform duration-300 group-hover:-translate-x-1">
                                                ←
                                            </span>

                                            Continue shopping
                                        </a>

                                        <button
                                            type="button"
                                            onClick={handleClearCart}
                                            className="text-[8px] font-medium uppercase tracking-[0.17em] text-neutral-400 transition-colors hover:text-black"
                                        >
                                            Clear shopping bag
                                        </button>
                                    </div>
                                </div>

                                {/* Summary */}
                                <CartOrderSummary
                                    subtotal={subtotal}
                                    shipping={shipping}
                                    total={total}
                                    totalItems={totalItems}
                                />

                            </div>
                        </section>
                    </motion.div>
                )}
            </AnimatePresence>

            <CartEditorialFooter />

        </div>
    );
}