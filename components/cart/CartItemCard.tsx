"use client";

import Image from "next/image";
import Link from "next/link";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
    ArrowUpRight,
    Minus,
    Plus,
    Trash2,
} from "lucide-react";

import type { CartItem } from "@/lib/product-storage";

interface CartItemCardProps {
    item: CartItem;
    index: number;
    onQuantityChange: (item: CartItem, amount: number) => void;
    onRemove: (item: CartItem) => void;
    isRemoving: boolean;
}

export default function CartItemCard({
    item,
    index,
    onQuantityChange,
    onRemove,
    isRemoving,
}: CartItemCardProps) {
    const reduceMotion = useReducedMotion();

    const itemTotal = item.price * item.quantity;

    return (
        <motion.article
            layout={!reduceMotion}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{
                opacity: isRemoving ? 0 : 1,
                x: isRemoving ? 35 : 0,
                scale: isRemoving ? 0.98 : 1,
            }}
            exit={{
                opacity: 0,
                height: 0,
                marginTop: 0,
                marginBottom: 0,
                paddingTop: 0,
                paddingBottom: 0,
            }}
            transition={{
                duration: 0.3,
                delay: reduceMotion ? 0 : Math.min(index * 0.045, 0.2),
                ease: [0.22, 1, 0.36, 1],
            }}
            className="group relative grid grid-cols-[112px_1fr] gap-5 border-b border-neutral-200 py-7 sm:grid-cols-[145px_1fr] sm:gap-8 sm:py-9 lg:grid-cols-[160px_1fr]"
        >
            {/* Image */}
            <Link
                href={`/product/${item.slug}`}
                className="relative aspect-[4/5] overflow-hidden bg-neutral-100"
            >
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 640px) 112px, 160px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
                />

                <div className="pointer-events-none absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/[0.03]" />

                <div className="absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center bg-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight size={14} />
                </div>
            </Link>

            {/* Information */}
            <div className="flex min-w-0 flex-col justify-between">

                <div>
                    <div className="mb-2 flex items-center justify-between gap-3">
                        <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-neutral-400">
                            NOIR STUDIO
                        </span>

                        <button
                            type="button"
                            onClick={() => onRemove(item)}
                            disabled={isRemoving}
                            aria-label={`Remove ${item.name}`}
                            className="flex h-8 w-8 shrink-0 items-center justify-center text-neutral-400 transition-all duration-300 hover:bg-black hover:text-white disabled:opacity-50 sm:opacity-0 sm:group-hover:opacity-100"
                        >
                            <Trash2 size={14} strokeWidth={1.5} />
                        </button>
                    </div>

                    <Link
                        href={`/product/${item.slug}`}
                        className="inline-block max-w-full text-sm font-medium leading-6 tracking-tight transition-colors hover:text-neutral-500 sm:text-base"
                    >
                        {item.name}
                    </Link>

                    <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[10px] text-neutral-500">
                        <span>
                            Color:{" "}
                            <span className="font-medium text-black">
                                {item.color}
                            </span>
                        </span>

                        <span>
                            Size:{" "}
                            <span className="font-medium text-black">
                                {item.size}
                            </span>
                        </span>
                    </div>

                    <span className="mt-3 block text-xs font-medium sm:hidden">
                        ${itemTotal.toFixed(2)}
                    </span>
                </div>

                {/* Bottom Controls */}
                <div className="mt-5 flex flex-wrap items-end justify-between gap-4">

                    {/* Quantity */}
                    <div>
                        <span className="mb-2 block text-[8px] uppercase tracking-[0.18em] text-neutral-400">
                            Quantity
                        </span>

                        <div className="flex h-9 items-center border border-neutral-200 transition-colors duration-300 hover:border-black">
                            <button
                                type="button"
                                onClick={() => onQuantityChange(item, -1)}
                                disabled={item.quantity <= 1 || isRemoving}
                                aria-label="Decrease quantity"
                                className="flex h-full w-9 items-center justify-center transition-colors hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <Minus size={12} />
                            </button>

                            <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                    key={item.quantity}
                                    initial={{ opacity: 0, y: 7 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -7 }}
                                    className="w-7 text-center text-xs tabular-nums"
                                >
                                    {item.quantity}
                                </motion.span>
                            </AnimatePresence>

                            <button
                                type="button"
                                onClick={() => onQuantityChange(item, 1)}
                                disabled={isRemoving}
                                aria-label="Increase quantity"
                                className="flex h-full w-9 items-center justify-center transition-colors hover:bg-neutral-100"
                            >
                                <Plus size={12} />
                            </button>
                        </div>
                    </div>

                    {/* Price */}
                    <div className="hidden text-right sm:block">
                        <span className="block text-[8px] uppercase tracking-[0.17em] text-neutral-400">
                            Total
                        </span>

                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={itemTotal}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                className="mt-2 block text-sm font-medium tabular-nums"
                            >
                                ${itemTotal.toFixed(2)}
                            </motion.span>
                        </AnimatePresence>

                        {item.quantity > 1 && (
                            <span className="mt-1 block text-[9px] text-neutral-400">
                                ${item.price.toFixed(2)} / piece
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </motion.article>
    );
}