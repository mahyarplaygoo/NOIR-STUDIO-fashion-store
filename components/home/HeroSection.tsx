"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 35,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};

const imageTransition = {
    duration: 1.1,
    ease: [0.22, 1, 0.36, 1] as const,
};

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-white px-5 pb-12 pt-8 sm:px-8 lg:px-12 lg:pb-16 lg:pt-12">
            <div className="mx-auto max-w-[1600px]">
                <div className="grid min-h-[650px] grid-cols-1 items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">

                    {/* Left Content */}
                    <div className="relative z-10 flex flex-col items-start">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            className="mb-8 flex items-center gap-3"
                        >
                            <span className="h-px w-9 bg-black" />

                            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-black/50">
                                New Collection — 2026
                            </span>
                        </motion.div>

                        <motion.h1
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            transition={{ delay: 0.1 }}
                            className="max-w-[650px] text-[clamp(4rem,8vw,8.5rem)] font-semibold leading-[0.82] tracking-[-0.085em] text-black"
                        >
                            BEYOND
                            <br />
                            THE
                            <br />
                            <span className="font-light italic">
                                ORDINARY.
                            </span>
                        </motion.h1>

                        <motion.p
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            transition={{ delay: 0.2 }}
                            className="mt-9 max-w-[390px] text-[13px] leading-7 text-black/50 sm:text-sm"
                        >
                            Redefining everyday essentials through timeless
                            design, refined details, and effortless
                            sophistication.
                        </motion.p>

                        {/* Buttons */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            transition={{ delay: 0.3 }}
                            className="mt-9 flex flex-wrap items-center gap-3"
                        >
                            <Link
                                href="/shop"
                                className="group flex h-14 items-center gap-8 bg-black px-7 text-[10px] font-semibold uppercase tracking-[0.16em] text-white transition-colors duration-300 hover:bg-neutral-800"
                            >
                                Explore Collection

                                <ArrowUpRight
                                    size={16}
                                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="/shop?filter=new"
                                className="group flex h-14 items-center gap-3 border border-black/15 px-6 text-[10px] font-semibold uppercase tracking-[0.16em] text-black transition-colors duration-300 hover:border-black hover:bg-black hover:text-white"
                            >
                                Discover New

                                <ArrowUpRight
                                    size={15}
                                    className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </Link>
                        </motion.div>

                        {/* Bottom Information */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.8, duration: 0.8 }}
                            className="mt-16 hidden w-full max-w-[430px] grid-cols-2 border-t border-black/10 pt-5 sm:grid"
                        >
                            <div>
                                <span className="block text-[9px] uppercase tracking-[0.2em] text-black/35">
                                    Our Philosophy
                                </span>

                                <span className="mt-2 block text-[11px] font-medium tracking-wide text-black">
                                    Less, But Better.
                                </span>
                            </div>

                            <div>
                                <span className="block text-[9px] uppercase tracking-[0.2em] text-black/35">
                                    Designed For
                                </span>

                                <span className="mt-2 block text-[11px] font-medium tracking-wide text-black">
                                    The Individual.
                                </span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Image Collage */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={imageTransition}
                        className="relative mx-auto h-[520px] w-full max-w-[700px] sm:h-[650px] lg:h-[720px]"
                    >
                        {/* Decorative Background */}
                        <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5F5F5] blur-3xl" />

                        {/* Back Image - Left */}
                        <motion.div
                            initial={{ opacity: 0, x: 45, y: 20, rotate: 0 }}
                            animate={{ opacity: 1, x: 0, y: 0, rotate: -10 }}
                            transition={{
                                ...imageTransition,
                                delay: 0.2,
                            }}
                            className="absolute left-[5%] top-[13%] z-10 h-[65%] w-[49%] overflow-hidden border-[6px] border-white bg-neutral-100 shadow-[0_25px_60px_rgba(0,0,0,0.12)] sm:border-[9px]"
                        >
                            <Image
                                src="/images/banner/banner3.webp"
                                alt="NOIR fashion editorial"
                                fill
                                priority
                                sizes="(max-width: 1024px) 45vw, 30vw"
                                className="object-cover"
                            />
                        </motion.div>

                        {/* Back Image - Right */}
                        <motion.div
                            initial={{ opacity: 0, x: -45, y: 20, rotate: 0 }}
                            animate={{ opacity: 1, x: 0, y: 0, rotate: 9 }}
                            transition={{
                                ...imageTransition,
                                delay: 0.35,
                            }}
                            className="absolute right-[3%] top-[8%] z-20 h-[66%] w-[49%] overflow-hidden border-[6px] border-white bg-neutral-100 shadow-[0_25px_60px_rgba(0,0,0,0.12)] sm:border-[9px]"
                        >
                            <Image
                                src="/images/banner/banner5.webp"
                                alt="NOIR contemporary collection"
                                fill
                                priority
                                sizes="(max-width: 1024px) 45vw, 30vw"
                                className="object-cover"
                            />
                        </motion.div>

                        {/* Main Image */}
                        <motion.div
                            initial={{ opacity: 0, y: 50, scale: 0.92 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                ...imageTransition,
                                delay: 0.5,
                            }}
                            className="absolute bottom-[2%] left-1/2 z-30 h-[67%] w-[58%] -translate-x-1/2 overflow-hidden border-[7px] border-white bg-neutral-100 shadow-[0_30px_80px_rgba(0,0,0,0.18)] sm:border-[10px]"
                        >
                            <Image
                                src="/images/banner/banner6.webp"
                                alt="NOIR premium fashion collection"
                                fill
                                priority
                                sizes="(max-width: 1024px) 55vw, 40vw"
                                className="object-cover transition-transform duration-1000 hover:scale-105"
                            />
                        </motion.div>

                        {/* Floating Label */}
                        <motion.div
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 1.2, duration: 0.7 }}
                            className="absolute bottom-[5%] right-[1%] z-40 hidden border border-black/10 bg-white/90 px-5 py-4 shadow-xl backdrop-blur-md sm:block"
                        >
                            <span className="block text-[9px] uppercase tracking-[0.25em] text-black">
                                NOIR Collection
                            </span>

                            <span className="mt-2 block text-sm font-medium text-gray-800">
                                Timeless By Design.
                            </span>
                        </motion.div>

                        {/* Small Decorative Number */}
                        <span className="absolute left-[3%] top-[3%] z-0 text-[11px] font-medium tracking-[0.3em] text-black/35">
                            01 — 03
                        </span>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.7 }}
                    className="mt-10 flex items-center justify-between border-t border-black/10 pt-6"
                >
                    <div className="flex items-center gap-3">
                        <span className="h-1.5 w-1.5 rounded-full bg-black" />

                        <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-black/50">
                            Crafted With Intention
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-black/50">
                            Scroll To Discover
                        </span>

                        <ArrowDown
                            size={14}
                            strokeWidth={1.5}
                            className="animate-bounce text-black"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}