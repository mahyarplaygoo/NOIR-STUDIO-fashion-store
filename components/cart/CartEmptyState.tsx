"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

import {
    ArrowRight,
    MoveUpRight,
    ShoppingBag,
} from "lucide-react";

export default function CartEmptyState() {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative flex min-h-[650px] items-center justify-center overflow-hidden bg-white px-5 py-24">

            {/* Decorative Background */}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-neutral-100" />

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[370px] w-[370px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-neutral-100" />

            <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 flex max-w-lg flex-col items-center text-center"
            >
                <motion.div
                    animate={
                        reduceMotion
                            ? {}
                            : { y: [0, -9, 0] }
                    }
                    transition={{
                        duration: 3.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="relative mb-10 flex h-28 w-28 items-center justify-center border border-neutral-200 bg-white"
                >
                    <ShoppingBag
                        size={36}
                        strokeWidth={1}
                    />

                    <span className="absolute -right-2 -top-2 flex h-7 w-7 items-center justify-center bg-black text-[9px] text-white">
                        0
                    </span>
                </motion.div>

                <span className="mb-5 text-[9px] font-semibold uppercase tracking-[0.35em] text-neutral-400">
                    A little space for something new
                </span>

                <h2 className="text-4xl font-medium leading-tight tracking-[-0.07em] sm:text-5xl">
                    Your bag is
                    <span className="ml-2 font-serif italic font-normal">
                        waiting.
                    </span>
                </h2>

                <p className="mt-6 max-w-sm text-xs leading-7 text-neutral-500">
                    Your next favorite piece might be just one discovery away.
                    Explore the NOIR collection and find something extraordinary.
                </p>

                <Link
                    href="/shop"
                    className="group mt-10 flex h-14 items-center gap-6 bg-black px-8 text-[9px] font-semibold uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-neutral-800"
                >
                    Explore collection

                    <ArrowRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                </Link>

                <Link
                    href="/"
                    className="mt-7 flex items-center gap-2 text-[9px] uppercase tracking-[0.16em] text-neutral-400 transition-colors hover:text-black"
                >
                    Back to homepage
                    <MoveUpRight size={12} />
                </Link>
            </motion.div>
        </section>
    );
}