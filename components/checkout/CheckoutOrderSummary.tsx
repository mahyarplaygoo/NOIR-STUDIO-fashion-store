"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag } from "lucide-react";

import type { CartItem } from "@/lib/product-storage";

interface CheckoutOrderSummaryProps {
    items: CartItem[];
    subtotal: number;
    shipping: number;
    total: number;
}

export default function CheckoutOrderSummary({
    items,
    subtotal,
    shipping,
    total,
}: CheckoutOrderSummaryProps) {
    const formatPrice = (price: number) => `$${price.toFixed(2)}`;

    return (
        <motion.aside
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="h-fit border border-neutral-200 bg-white lg:sticky lg:top-8"
        >
            <div className="flex items-center justify-between border-b border-neutral-200 p-6">
                <div>
                    <span className="text-[8px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
                        Your selection
                    </span>

                    <h2 className="mt-2 text-xl font-medium tracking-tight">
                        Order summary
                    </h2>
                </div>

                <div className="flex h-10 w-10 items-center justify-center bg-neutral-100">
                    <ShoppingBag size={17} strokeWidth={1.4} />
                </div>
            </div>

            {/* Products */}
            <div className="max-h-[360px] space-y-5 overflow-y-auto p-6">
                {items.map((item) => (
                    <div
                        key={`${item.productId}-${item.color}-${item.size}`}
                        className="flex gap-4"
                    >
                        <div className="relative h-[86px] w-[70px] shrink-0 bg-neutral-100">
                            <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="70px"
                                className="object-cover"
                            />

                            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-black text-[8px] text-white">
                                {item.quantity}
                            </span>
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col justify-between py-1">
                            <div>
                                <h3 className="text-xs font-medium leading-5">
                                    {item.name}
                                </h3>

                                <p className="mt-1 text-[9px] text-neutral-400">
                                    {item.color} / {item.size}
                                </p>
                            </div>

                            <span className="text-xs font-medium">
                                {formatPrice(item.price * item.quantity)}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Price Details */}
            <div className="space-y-4 border-t border-neutral-200 p-6">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-500">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-500">Shipping</span>

                    <span className={shipping === 0 ? "text-green-700" : ""}>
                        {shipping === 0
                            ? "Complimentary"
                            : formatPrice(shipping)}
                    </span>
                </div>

                <div className="border-t border-neutral-200 pt-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-semibold">
                            Total
                        </span>

                        <AnimatePresence mode="wait">
                            <motion.span
                                key={total}
                                initial={{ opacity: 0, y: 8 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                className="text-2xl font-medium tracking-tight"
                            >
                                {formatPrice(total)}
                            </motion.span>
                        </AnimatePresence>
                    </div>

                    <p className="mt-2 text-[9px] text-neutral-400">
                        Taxes included where applicable.
                    </p>
                </div>
            </div>

            <div className="border-t border-neutral-200 bg-neutral-50 px-6 py-5">
                <p className="text-center text-[8px] uppercase tracking-[0.18em] text-neutral-400">
                    NOIR — Beyond the ordinary.
                </p>
            </div>
        </motion.aside>
    );
}