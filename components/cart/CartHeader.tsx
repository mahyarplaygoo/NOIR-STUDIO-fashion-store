"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

interface CartHeaderProps {
    totalItems: number;
}

export default function CartHeader({ totalItems }: CartHeaderProps) {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative overflow-hidden border-b border-neutral-200 bg-white">
            <div className="pointer-events-none absolute -right-32 -top-40 h-[420px] w-[420px] rounded-full bg-neutral-100/70 blur-3xl" />

            <div className="relative mx-auto max-w-[1440px] px-5 pb-12 pt-9 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">

                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-12 flex items-center gap-2 text-[9px] uppercase tracking-[0.17em] text-neutral-400 sm:mb-16"
                >
                    <Link href="/" className="transition-colors hover:text-black">
                        Home
                    </Link>

                    <ChevronRight size={12} />

                    <span className="text-black">Shopping Bag</span>
                </motion.div>

                <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

                    <div className="overflow-hidden">
                        <motion.span
                            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="mb-5 block text-[9px] font-semibold uppercase tracking-[0.35em] text-neutral-400"
                        >
                            YOUR SELECTION — NOIR STUDIO
                        </motion.span>

                        <div className="overflow-hidden">
                            <motion.h1
                                initial={reduceMotion ? false : { opacity: 0, y: 65 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.85,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="text-[clamp(3.5rem,9vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.085em]"
                            >
                                Shopping
                                <span className="ml-3 font-serif font-normal italic">
                                    bag.
                                </span>
                            </motion.h1>
                        </div>
                    </div>

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, x: 25 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.65, delay: 0.2 }}
                        className="flex items-center justify-between gap-8 border-t border-neutral-200 pt-5 md:min-w-[220px] md:border-t-0 md:pt-0"
                    >
                        <div>
                            <span className="block text-[9px] uppercase tracking-[0.2em] text-neutral-400">
                                Selected pieces
                            </span>

                            <motion.span
                                key={totalItems}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-2 block text-3xl font-medium tracking-tight"
                            >
                                {String(totalItems).padStart(2, "0")}
                            </motion.span>
                        </div>

                        <Link
                            href="/shop"
                            className="group flex h-11 items-center gap-3 border border-neutral-200 px-4 text-[9px] font-semibold uppercase tracking-[0.15em] transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
                        >
                            Continue shopping

                            <ArrowRight
                                size={13}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </Link>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.35 }}
                    className="mt-12 h-px origin-left bg-neutral-200 sm:mt-16"
                />
            </div>
        </section>
    );
}