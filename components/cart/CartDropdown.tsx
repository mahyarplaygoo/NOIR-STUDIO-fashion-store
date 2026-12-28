"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
    ShoppingBag,
    X,
    Plus,
    Minus,
    ArrowRight,
    Trash2,
    ArrowUpRight,
    ShoppingCart,
} from "lucide-react";

import {
    getCart,
    removeFromCart,
    updateCartQuantity,
} from "@/lib/product-storage";

import type { CartItem } from "@/lib/product-storage";

export default function CartDropdown() {
    const [open, setOpen] = useState(false);
    const [items, setItems] = useState<CartItem[]>([]);
    const [mounted, setMounted] = useState(false);

    const dropdownRef = useRef<HTMLDivElement>(null);

    // --------------------------------------------------
    // Cart Data
    // --------------------------------------------------

    const syncCart = useCallback(() => {
        setItems(getCart());
    }, []);

    useEffect(() => {
        setMounted(true);
        syncCart();

        const handleCartUpdate = () => syncCart();

        const handleStorageUpdate = (event: StorageEvent) => {
            if (event.key === "noir-cart") {
                syncCart();
            }
        };

        window.addEventListener("noir-cart-updated", handleCartUpdate);
        window.addEventListener("storage", handleStorageUpdate);

        return () => {
            window.removeEventListener("noir-cart-updated", handleCartUpdate);
            window.removeEventListener("storage", handleStorageUpdate);
        };
    }, [syncCart]);

    // --------------------------------------------------
    // Calculations
    // --------------------------------------------------

    const totalItems = items.reduce(
        (total, item) => total + item.quantity,
        0
    );

    const subtotal = items.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    const formatPrice = (price: number) => `$${price.toFixed(2)}`;

    // --------------------------------------------------
    // Cart Actions
    // --------------------------------------------------

    const handleRemove = (
        productId: number,
        color: string,
        size: string
    ) => {
        removeFromCart(productId, color, size);
        syncCart();

        window.dispatchEvent(new Event("noir-cart-updated"));
    };

    const handleQuantity = (
        productId: number,
        color: string,
        size: string,
        currentQuantity: number,
        amount: number
    ) => {
        const newQuantity = currentQuantity + amount;

        if (newQuantity <= 0) {
            handleRemove(productId, color, size);
            return;
        }

        updateCartQuantity(productId, color, size, newQuantity);

        syncCart();

        window.dispatchEvent(new Event("noir-cart-updated"));
    };

    // --------------------------------------------------
    // Close Dropdown
    // --------------------------------------------------

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent | TouchEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setOpen(false);
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("touchstart", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("touchstart", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    if (!mounted) {
        return (
            <div className="relative flex h-10 w-10 items-center justify-center">
                <ShoppingBag size={19} strokeWidth={1.5} />
            </div>
        );
    }

    // --------------------------------------------------
    // Render
    // --------------------------------------------------

    return (
        <div ref={dropdownRef} className="relative">

            {/* Cart Trigger */}
            <button
                type="button"
                onClick={() => {
                    syncCart();
                    setOpen((prev) => !prev);
                }}
                aria-label="Shopping bag"
                aria-expanded={open}
                className="group relative flex h-10 w-10 items-center justify-center text-black transition-colors hover:bg-black/[0.04]"
            >
                <motion.div
                    animate={totalItems > 0 ? { scale: [1, 1.12, 1] } : {}}
                    transition={{ duration: 0.3 }}
                >
                    <ShoppingBag size={19} strokeWidth={1.5} />
                </motion.div>

                <AnimatePresence>
                    {totalItems > 0 && (
                        <motion.span
                            key={totalItems}
                            initial={{ scale: 0, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0, opacity: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 25,
                            }}
                            className="absolute -right-0.5 -top-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-black px-1 text-[9px] font-semibold text-white"
                        >
                            {totalItems > 99 ? "99+" : totalItems}
                        </motion.span>
                    )}
                </AnimatePresence>
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {open && (
                    <>
                        {/* Mobile Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 z-40 bg-black/20 backdrop-blur-[2px] sm:hidden"
                            onClick={() => setOpen(false)}
                        />

                        {/* Cart Panel */}
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 12,
                                scale: 0.98,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                y: 8,
                                scale: 0.98,
                            }}
                            transition={{
                                duration: 0.25,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="
                                fixed left-4 right-4 top-[76px] z-50
                                flex max-h-[calc(100dvh-92px)] flex-col
                                overflow-hidden border border-black/[0.08]
                                bg-white shadow-[0_25px_80px_rgba(0,0,0,0.13)]
                                sm:absolute sm:left-auto sm:right-0
                                sm:top-[calc(100%+18px)] sm:w-[390px]
                                sm:max-h-[min(650px,calc(100dvh-100px))]
                            "
                        >

                            {/* Header */}
                            <div className="flex shrink-0 items-center justify-between border-b border-black/[0.07] px-4 py-4 sm:px-6 sm:py-5">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-sm font-semibold tracking-tight text-black">
                                            Shopping Bag
                                        </h3>

                                        <span className="h-1 w-1 rounded-full bg-black/30" />

                                        <span className="text-[10px] text-black/40">
                                            NOIR STUDIO
                                        </span>
                                    </div>

                                    <p className="mt-1.5 text-[10px] uppercase tracking-[0.16em] text-black/40">
                                        {totalItems} {totalItems === 1 ? "Item" : "Items"}
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setOpen(false)}
                                    aria-label="Close cart"
                                    className="flex h-9 w-9 items-center justify-center text-black/40 transition-all hover:bg-black/[0.05] hover:text-black"
                                >
                                    <X size={17} strokeWidth={1.5} />
                                </button>
                            </div>

                            {/* Products */}
                            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 scrollbar-thin sm:px-6">
                                <AnimatePresence mode="popLayout" initial={false}>
                                    {items.length > 0 ? (
                                        <div className="divide-y divide-black/[0.07]">
                                            {items.map((item, index) => (
                                                <motion.div
                                                    key={`${item.productId}-${item.color}-${item.size}`}
                                                    layout
                                                    initial={{
                                                        opacity: 0,
                                                        y: 10,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        y: 0,
                                                    }}
                                                    exit={{
                                                        opacity: 0,
                                                        x: 20,
                                                    }}
                                                    transition={{
                                                        duration: 0.2,
                                                        delay: index * 0.03,
                                                    }}
                                                    className="flex gap-3 py-4 sm:gap-4 sm:py-5"
                                                >
                                                    {/* Product Image */}
                                                    <Link
                                                        href={`/product/${item.slug}`}
                                                        onClick={() => setOpen(false)}
                                                        className="group relative h-[94px] w-[72px] shrink-0 overflow-hidden bg-[#F4F4F4] sm:h-[105px] sm:w-[82px]"
                                                    >
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            fill
                                                            sizes="(max-width: 640px) 72px, 82px"
                                                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                        />
                                                    </Link>

                                                    {/* Product Information */}
                                                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                                                        <div>
                                                            <div className="flex items-start justify-between gap-2">
                                                                <Link
                                                                    href={`/product/${item.slug}`}
                                                                    onClick={() => setOpen(false)}
                                                                    className="line-clamp-2 text-[11px] font-medium leading-5 text-black transition-opacity hover:opacity-50 sm:text-[12px]"
                                                                >
                                                                    {item.name}
                                                                </Link>

                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleRemove(
                                                                            item.productId,
                                                                            item.color,
                                                                            item.size
                                                                        )
                                                                    }
                                                                    aria-label={`Remove ${item.name}`}
                                                                    className="flex h-6 w-6 shrink-0 items-center justify-center text-black/30 transition-colors hover:text-red-500"
                                                                >
                                                                    <Trash2 size={14} strokeWidth={1.5} />
                                                                </button>
                                                            </div>

                                                            <p className="mt-1 text-[10px] text-black/40">
                                                                Size: {item.size}
                                                            </p>

                                                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                                                                <span className="text-[10px] text-black/40">
                                                                    Color:
                                                                </span>

                                                                <span className="text-[10px] text-black/60">
                                                                    {item.color}
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* Quantity & Price */}
                                                        <div className="mt-2 flex items-center justify-between gap-2">
                                                            <div className="flex h-7 items-center border border-black/10">
                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleQuantity(
                                                                            item.productId,
                                                                            item.color,
                                                                            item.size,
                                                                            item.quantity,
                                                                            -1
                                                                        )
                                                                    }
                                                                    aria-label="Decrease quantity"
                                                                    className="flex h-full w-7 items-center justify-center text-black/50 transition-colors hover:bg-black/[0.05] hover:text-black"
                                                                >
                                                                    <Minus size={11} />
                                                                </button>

                                                                <span className="w-7 text-center text-[10px] font-medium text-black">
                                                                    {item.quantity}
                                                                </span>

                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        handleQuantity(
                                                                            item.productId,
                                                                            item.color,
                                                                            item.size,
                                                                            item.quantity,
                                                                            1
                                                                        )
                                                                    }
                                                                    aria-label="Increase quantity"
                                                                    className="flex h-full w-7 items-center justify-center text-black/50 transition-colors hover:bg-black/[0.05] hover:text-black"
                                                                >
                                                                    <Plus size={11} />
                                                                </button>
                                                            </div>

                                                            <span className="whitespace-nowrap text-xs font-semibold text-black">
                                                                {formatPrice(item.price * item.quantity)}
                                                            </span>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    ) : (
                                        /* Empty Cart */
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            className="flex flex-col items-center py-10 text-center sm:py-14"
                                        >
                                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F5F5F5]">
                                                <ShoppingCart
                                                    size={25}
                                                    strokeWidth={1.2}
                                                    className="text-black/40"
                                                />
                                            </div>

                                            <h4 className="mt-5 text-sm font-semibold text-black">
                                                Your bag is empty
                                            </h4>

                                            <p className="mt-2 max-w-[220px] text-[11px] leading-5 text-black/40">
                                                Your next favorite piece is waiting to be discovered.
                                            </p>

                                            <Link
                                                href="/shop"
                                                onClick={() => setOpen(false)}
                                                className="mt-6 inline-flex h-10 items-center gap-3 bg-black px-5 text-[9px] font-semibold uppercase tracking-[0.15em] text-white transition-colors hover:bg-black/80"
                                            >
                                                Explore Collection
                                                <ArrowUpRight size={13} />
                                            </Link>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Footer */}
                            <AnimatePresence>
                                {items.length > 0 && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        exit={{ opacity: 0, height: 0 }}
                                        className="shrink-0 overflow-hidden border-t border-black/[0.07]"
                                    >
                                        <div className="px-4 py-4 sm:px-6 sm:py-5">
                                            <div className="flex items-center justify-between">
                                                <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-black/50">
                                                    Subtotal
                                                </span>

                                                <motion.span
                                                    key={subtotal}
                                                    initial={{ opacity: 0, y: 5 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    className="text-base font-semibold tracking-tight text-black"
                                                >
                                                    {formatPrice(subtotal)}
                                                </motion.span>
                                            </div>

                                            <p className="mt-2 text-[10px] leading-5 text-black/40">
                                                Shipping and taxes calculated at checkout.
                                            </p>

                                            <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:gap-3">
                                                <Link
                                                    href="/cart"
                                                    onClick={() => setOpen(false)}
                                                    className="group flex h-10 items-center justify-center gap-1.5 border border-black text-[9px] font-semibold uppercase tracking-[0.08em] text-black transition-all hover:bg-black hover:text-white sm:h-11 sm:gap-2 sm:tracking-[0.12em]"
                                                >
                                                    View Cart
                                                    <ArrowUpRight size={13} />
                                                </Link>

                                                <Link
                                                    href="/checkout"
                                                    onClick={() => setOpen(false)}
                                                    className="flex h-10 items-center justify-center gap-1.5 bg-black text-[9px] font-semibold uppercase tracking-[0.08em] text-white transition-all hover:bg-black/80 sm:h-11 sm:gap-2 sm:tracking-[0.12em]"
                                                >
                                                    Checkout
                                                    <ArrowRight size={14} />
                                                </Link>
                                            </div>

                                            <div className="mt-4 flex items-center justify-center gap-2 sm:mt-5">
                                                <span className="h-1 w-1 rounded-full bg-black/30" />

                                                <p className="text-[8px] uppercase tracking-[0.18em] text-black/35">
                                                    Beyond The Ordinary
                                                </p>

                                                <span className="h-1 w-1 rounded-full bg-black/30" />
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}