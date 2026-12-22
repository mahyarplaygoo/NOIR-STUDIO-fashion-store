"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight, LockKeyhole } from "lucide-react";

export default function CheckoutHeader() {
    const reduceMotion = useReducedMotion();

    return (
        <header className="border-b border-neutral-200 bg-white">
            <div className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 lg:px-12">

                <div className="flex items-center justify-between">
                    <Link
                        href="/"
                        className="text-2xl font-semibold tracking-[-0.09em]"
                    >
                        NOIR<span className="text-neutral-400">.</span>
                    </Link>

                    <div className="flex items-center gap-2 text-[9px] uppercase tracking-[0.17em] text-neutral-400">
                        <LockKeyhole size={13} />
                        Secure checkout
                    </div>
                </div>

                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mt-10"
                >
                    <div className="mb-5 flex items-center gap-2 text-[9px] uppercase tracking-[0.17em] text-neutral-400">
                        <Link href="/" className="hover:text-black">
                            Home
                        </Link>

                        <ChevronRight size={12} />

                        <Link href="/cart" className="hover:text-black">
                            Shopping Bag
                        </Link>

                        <ChevronRight size={12} />

                        <span className="text-black">Checkout</span>
                    </div>

                    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                        <div>
                            <span className="mb-3 block text-[9px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
                                Almost yours
                            </span>

                            <h1 className="text-5xl font-medium tracking-[-0.075em] sm:text-6xl lg:text-7xl">
                                Check
                                <span className="ml-2 font-serif italic font-normal">
                                    out.
                                </span>
                            </h1>
                        </div>

                        <p className="max-w-[230px] text-xs leading-6 text-neutral-500">
                            A few final details, and your next favorite piece
                            will be on its way.
                        </p>
                    </div>
                </motion.div>
            </div>
        </header>
    );
}