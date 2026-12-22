"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function ShopHero() {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative isolate min-h-[680px] overflow-hidden bg-neutral-900 text-white sm:min-h-[760px] lg:min-h-[820px]">

            {/* Background Image */}
            <div className="absolute inset-0 -z-20">
                <Image
                    src="/images/banner/shop-hero.webp"
                    alt="NOIR fashion editorial collection"
                    fill
                    priority
                    quality={85}
                    sizes="100vw"
                    className="object-cover object-center"
                />
            </div>

            {/* Cinematic Overlay */}
            <div className="absolute inset-0 -z-10 bg-black/20" />

            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-black/20" />

            <div className="relative mx-auto flex min-h-[680px] max-w-[1800px] flex-col justify-between px-6 pb-8 pt-9 sm:min-h-[760px] sm:px-12 sm:pb-10 sm:pt-12 lg:min-h-[820px] lg:px-16 lg:pb-12 lg:pt-14">

                {/* Header */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="flex items-center justify-between"
                >
                    <span className="text-[11px] font-semibold tracking-[0.3em]">
                        NOIR STUDIO
                    </span>

                    <span className="hidden text-[9px] uppercase tracking-[0.3em] text-white/70 sm:block">
                        COLLECTION N° 001 — 2026
                    </span>

                    <span className="text-[9px] tracking-[0.2em] text-white/70">
                        EST. MMXXVI
                    </span>
                </motion.div>

                {/* Center Content */}
                <div className="relative z-10 mx-auto w-full max-w-[1400px] py-24">

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="mb-6 flex items-center justify-center gap-3"
                    >
                        <span className="h-px w-8 bg-white/70" />

                        <span className="text-[9px] uppercase tracking-[0.4em] text-white/80">
                            A NEW PERSPECTIVE
                        </span>

                        <span className="h-px w-8 bg-white/70" />
                    </motion.div>

                    <motion.h1
                        initial={reduceMotion ? false : { opacity: 0, y: 45 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 1,
                            delay: 0.1,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="text-center text-[clamp(4rem,11vw,11rem)] font-medium leading-[0.85] tracking-[-0.085em]"
                    >
                        THE
                        <br />
                        <span className="font-normal italic">
                            COLLECTION
                        </span>
                        <span>.</span>
                    </motion.h1>

                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="mt-9 flex flex-col items-center"
                    >
                        <p className="max-w-[390px] text-center text-xs leading-7 text-white/75 sm:text-sm">
                            Timeless essentials. Refined silhouettes.
                            A wardrobe built around the art of simplicity.
                        </p>

                        <Link
                            href="#shop-products"
                            className="group mt-8 inline-flex items-center gap-5 border-b border-white/70 pb-3 text-[10px] font-medium uppercase tracking-[0.25em] transition-colors hover:border-white hover:text-white/70"
                        >
                            Explore Collection

                            <ArrowUpRight
                                size={15}
                                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                            />
                        </Link>
                    </motion.div>
                </div>

                {/* Bottom */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8, duration: 0.8 }}
                    className="flex items-end justify-between border-t border-white/25 pt-5"
                >
                    <div className="hidden sm:block">
                        <span className="block text-[9px] uppercase tracking-[0.25em] text-white/50">
                            DESIGNED BEYOND TRENDS
                        </span>

                        <span className="mt-2 block text-[10px] tracking-wider text-white/80">
                            BEYOND THE ORDINARY.
                        </span>
                    </div>

                    <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.25em] text-white/70">
                        <span>SCROLL TO DISCOVER</span>
                        <ArrowDown size={13} className="animate-bounce" />
                    </div>

                    <span className="text-[9px] tracking-[0.2em] text-white/50">
                        01 / 01
                    </span>
                </motion.div>
            </div>
        </section>
    );
}