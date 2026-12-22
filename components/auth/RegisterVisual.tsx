"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function RegisterVisual() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <section className="relative h-full min-h-screen overflow-hidden bg-neutral-900">

            <motion.img
                initial={shouldReduceMotion ? false : { scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.4, ease: "easeOut" }}
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=85&w=1800&auto=format&fit=crop"
                alt="NOIR fashion editorial"
                className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute inset-0 flex flex-col justify-between p-10 text-white xl:p-16">

                <div className="flex items-center justify-between">

                    <span className="text-[9px] font-semibold uppercase tracking-[0.35em]">
                        NOIR STUDIO
                    </span>

                    <span className="text-[9px] uppercase tracking-[0.2em] text-white/60">
                        EST. 2026
                    </span>

                </div>

                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-xl"
                >
                    <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-white/60">
                        A DIFFERENT PERSPECTIVE
                    </span>

                    <h2 className="mt-7 text-5xl font-medium leading-[1.05] tracking-[-0.06em] xl:text-7xl">
                        Style is
                        <br />
                        <span className="font-serif italic">
                            a statement.
                        </span>
                    </h2>

                    <p className="mt-7 max-w-sm text-xs leading-7 text-white/70">
                        Discover timeless essentials, carefully selected
                        collections and a style that speaks for itself.
                    </p>

                    <Link
                        href="/shop"
                        className="group mt-10 inline-flex items-center gap-5 border-b border-white/50 pb-3 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors hover:border-white"
                    >
                        Explore collection

                        <ArrowUpRight
                            size={15}
                            className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>
                </motion.div>

                <div className="flex items-center justify-between text-[8px] uppercase tracking-[0.2em] text-white/50">

                    <span>Beyond the ordinary.</span>

                    <span>01 — 03</span>

                </div>

            </div>

        </section>
    );
}