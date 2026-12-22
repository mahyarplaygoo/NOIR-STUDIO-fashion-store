"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import {
    ArrowRight,
    ChevronDown,
    LockKeyhole,
    Tag,
} from "lucide-react";

interface CartOrderSummaryProps {
    subtotal: number;
    shipping: number;
    total: number;
    totalItems: number;
}

export default function CartOrderSummary({
    subtotal,
    shipping,
    total,
    totalItems,
}: CartOrderSummaryProps) {
    const [promoOpen, setPromoOpen] = useState(false);
    const [promoCode, setPromoCode] = useState("");
    const [promoMessage, setPromoMessage] = useState("");

    const reduceMotion = useReducedMotion();

    const formatPrice = (price: number) => `$${price.toFixed(2)}`;

    const handlePromoSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!promoCode.trim()) {
            setPromoMessage("Please enter a discount code.");
            return;
        }

        setPromoMessage("This discount code is not available.");
    };

    return (
        <motion.aside
            initial={reduceMotion ? false : { opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative h-fit border border-neutral-200 bg-white lg:sticky lg:top-8"
        >
            {/* Top */}
            <div className="border-b border-neutral-200 p-6 sm:p-8">
                <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
                    Your purchase
                </span>

                <h2 className="mt-3 text-3xl font-medium tracking-[-0.06em]">
                    Order
                    <span className="ml-2 font-serif italic font-normal">
                        summary.
                    </span>
                </h2>
            </div>

            {/* Prices */}
            <div className="space-y-5 p-6 sm:p-8">
                <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-500">
                        Subtotal · {totalItems} items
                    </span>

                    <span className="font-medium tabular-nums">
                        {formatPrice(subtotal)}
                    </span>
                </div>

                <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-500">
                        Shipping
                    </span>

                    {shipping === 0 ? (
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-green-700">
                            Complimentary
                        </span>
                    ) : (
                        <span className="font-medium tabular-nums">
                            {formatPrice(shipping)}
                        </span>
                    )}
                </div>

                <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-500">
                        Discount
                    </span>

                    <span className="font-medium">$0.00</span>
                </div>
            </div>

            {/* Discount Code */}
            <div className="mx-6 border-y border-neutral-200 sm:mx-8">
                <button
                    type="button"
                    onClick={() => setPromoOpen(!promoOpen)}
                    className="flex w-full items-center justify-between py-5 text-xs font-medium"
                >
                    <span className="flex items-center gap-3">
                        <Tag size={14} strokeWidth={1.5} />
                        Add a discount code
                    </span>

                    <ChevronDown
                        size={14}
                        className={`transition-transform duration-300 ${
                            promoOpen ? "rotate-180" : ""
                        }`}
                    />
                </button>

                <AnimatePresence initial={false}>
                    {promoOpen && (
                        <motion.form
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.3 }}
                            onSubmit={handlePromoSubmit}
                            className="overflow-hidden"
                        >
                            <div className="flex gap-2 pb-5">
                                <input
                                    value={promoCode}
                                    onChange={(event) => {
                                        setPromoCode(event.target.value);
                                        setPromoMessage("");
                                    }}
                                    placeholder="Enter code"
                                    className="h-11 min-w-0 flex-1 border border-neutral-200 px-3 text-xs outline-none transition-colors focus:border-black"
                                />

                                <button
                                    type="submit"
                                    className="bg-black px-5 text-[9px] font-semibold uppercase tracking-wider text-white transition-colors hover:bg-neutral-700"
                                >
                                    Apply
                                </button>
                            </div>

                            {promoMessage && (
                                <p className="pb-4 text-[10px] text-neutral-500">
                                    {promoMessage}
                                </p>
                            )}
                        </motion.form>
                    )}
                </AnimatePresence>
            </div>

            {/* Total */}
            <div className="flex items-end justify-between p-6 sm:p-8">
                <div>
                    <span className="text-sm font-semibold">
                        Estimated total
                    </span>

                    <p className="mt-2 text-[9px] text-neutral-400">
                        Taxes included where applicable
                    </p>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                        key={total}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="text-2xl font-medium tracking-tight tabular-nums"
                    >
                        {formatPrice(total)}
                    </motion.span>
                </AnimatePresence>
            </div>

            {/* Checkout */}
            <div className="px-6 pb-6 sm:px-8 sm:pb-8">
                <Link
                    href="/checkout"
                    className="group relative flex h-14 w-full items-center justify-center overflow-hidden bg-black text-white"
                >
                    <span className="absolute inset-0 translate-y-full bg-neutral-800 transition-transform duration-500 group-hover:translate-y-0" />

                    <span className="relative flex items-center gap-4 text-[9px] font-semibold uppercase tracking-[0.22em]">
                        Proceed to checkout

                        <ArrowRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </span>
                </Link>

                <div className="mt-5 flex items-center justify-center gap-2 text-[8px] uppercase tracking-[0.18em] text-neutral-400">
                    <LockKeyhole size={12} />
                    Secure checkout experience
                </div>

                <div className="mt-8 border-t border-neutral-100 pt-6">
                    <p className="mb-4 text-center text-[8px] uppercase tracking-[0.2em] text-neutral-400">
                        Secure payment
                    </p>

                    <div className="flex flex-wrap justify-center gap-2">
                        {["VISA", "MASTER", "AMEX", "PAYPAL"].map((method) => (
                            <span
                                key={method}
                                className="flex h-8 items-center border border-neutral-200 px-3 text-[8px] font-bold tracking-wider text-neutral-500"
                            >
                                {method}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </motion.aside>
    );
}