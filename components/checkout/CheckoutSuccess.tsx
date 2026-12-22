"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, PackageCheck } from "lucide-react";

interface CheckoutSuccessProps {
    orderNumber: string;
    customerName: string;
}

export default function CheckoutSuccess({
    orderNumber,
    customerName,
}: CheckoutSuccessProps) {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative flex min-h-[75vh] items-center justify-center overflow-hidden px-5 py-24">

            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-neutral-100" />

            <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="relative z-10 mx-auto max-w-xl text-center"
            >
                <motion.div
                    initial={reduceMotion ? false : { scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{
                        type: "spring",
                        stiffness: 150,
                        damping: 14,
                    }}
                    className="mx-auto mb-9 flex h-24 w-24 items-center justify-center rounded-full bg-black text-white"
                >
                    <PackageCheck size={36} strokeWidth={1.2} />
                </motion.div>

                <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-neutral-400">
                    Thank you for choosing NOIR
                </span>

                <h1 className="mt-6 text-5xl font-medium tracking-[-0.08em] sm:text-6xl">
                    Order
                    <span className="ml-3 font-serif italic font-normal">
                        received.
                    </span>
                </h1>

                <p className="mt-6 text-sm leading-7 text-neutral-500">
                    Thank you, {customerName}. Your checkout preview has been
                    completed successfully.
                </p>

                <div className="mt-10 border border-neutral-200 p-7">
                    <span className="text-[8px] uppercase tracking-[0.2em] text-neutral-400">
                        Reference number
                    </span>

                    <p className="mt-3 text-xl font-semibold tracking-[0.1em]">
                        {orderNumber}
                    </p>

                    <div className="mt-5 flex items-center justify-center gap-2 text-[9px] text-neutral-400">
                        <Check size={13} />
                        Demo checkout completed
                    </div>
                </div>

                <Link
                    href="/shop"
                    className="group mt-9 inline-flex h-14 items-center gap-5 bg-black px-8 text-[9px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
                >
                    Continue shopping

                    <ArrowRight
                        size={15}
                        className="transition-transform group-hover:translate-x-1"
                    />
                </Link>
            </motion.div>
        </section>
    );
}