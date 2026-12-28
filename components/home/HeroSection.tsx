"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 25,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};

const imageTransition = {
    duration: 1,
    ease: [0.22, 1, 0.36, 1] as const,
};

export default function HeroSection() {
    const reduceMotion = useReducedMotion();

    const animationDuration = reduceMotion ? 0 : undefined;

    return (
        <section className="relative overflow-hidden bg-white px-5 pb-8 pt-10 sm:px-8 sm:pb-12 sm:pt-14 lg:px-12 lg:pb-16 lg:pt-12">
            <div className="mx-auto max-w-[1600px]">

                {/* Main Hero */}
                <div className="grid grid-cols-1 items-center gap-8 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10 xl:gap-16">

                    {/* Left Content */}
                    <div className="relative z-10 flex min-w-0 flex-col items-start lg:py-10">

                        {/* Collection Label */}
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            className="mb-7 flex items-center gap-3 sm:mb-9"
                        >
                            <span className="h-px w-8 bg-black sm:w-10" />

                            <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-black/50 sm:text-[10px] sm:tracking-[0.3em]">
                                New Collection — 2026
                            </span>
                        </motion.div>

                        {/* Heading */}
                        <motion.h1
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            transition={{
                                delay: 0.1,
                                duration: animationDuration,
                            }}
                            className="w-full text-[clamp(3.65rem,12vw,8.5rem)] font-semibold leading-[0.84] tracking-[-0.085em] text-black sm:text-[clamp(5rem,10vw,8rem)] lg:text-[clamp(4.5rem,6.2vw,7.5rem)] xl:text-[8.5rem]"
                        >
                            BEYOND
                            <br />
                            THE
                            <br />
                            <span className="font-light italic">
                                ORDINARY.
                            </span>
                        </motion.h1>

                        {/* Description */}
                        <motion.p
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            transition={{
                                delay: 0.2,
                                duration: animationDuration,
                            }}
                            className="mt-7 max-w-[390px] text-[12px] leading-7 text-black/50 sm:mt-9 sm:text-sm sm:leading-8"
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
                            transition={{
                                delay: 0.3,
                                duration: animationDuration,
                            }}
                            className="mt-7 flex w-full flex-wrap items-center gap-3 sm:mt-9 sm:w-auto sm:gap-4"
                        >
                            <Link
                                href="/shop"
                                className="group flex h-12 flex-1 items-center justify-between gap-5 bg-black px-5 text-[9px] font-semibold uppercase tracking-[0.13em] text-white transition-colors duration-300 hover:bg-neutral-800 sm:h-14 sm:flex-none sm:gap-8 sm:px-7 sm:text-[10px] sm:tracking-[0.16em]"
                            >
                                Explore Collection

                                <ArrowUpRight
                                    size={16}
                                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </Link>

                            <Link
                                href="/shop?filter=new"
                                className="group flex h-12 flex-1 items-center justify-between gap-3 border border-black/15 px-4 text-[9px] font-semibold uppercase tracking-[0.1em] text-black transition-colors duration-300 hover:border-black hover:bg-black hover:text-white sm:h-14 sm:flex-none sm:justify-center sm:gap-3 sm:px-6 sm:text-[10px] sm:tracking-[0.16em]"
                            >
                                Discover New

                                <ArrowUpRight
                                    size={15}
                                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                />
                            </Link>
                        </motion.div>

                        {/* Bottom Information */}
                        <motion.div
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.65,
                                duration: 0.7,
                            }}
                            className="mt-10 grid w-full max-w-[430px] grid-cols-2 border-t border-black/10 pt-5 sm:mt-14 sm:pt-6 lg:mt-16"
                        >
                            <div>
                                <span className="block text-[8px] uppercase tracking-[0.2em] text-black/35 sm:text-[9px]">
                                    Our Philosophy
                                </span>

                                <span className="mt-2 block text-[10px] font-medium tracking-wide text-black sm:text-[11px]">
                                    Less, But Better.
                                </span>
                            </div>

                            <div>
                                <span className="block text-[8px] uppercase tracking-[0.2em] text-black/35 sm:text-[9px]">
                                    Designed For
                                </span>

                                <span className="mt-2 block text-[10px] font-medium tracking-wide text-black sm:text-[11px]">
                                    The Individual.
                                </span>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Image Collage */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: reduceMotion ? 1 : 0.97,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                        }}
                        transition={imageTransition}
                        className="relative mx-auto h-[390px] w-full max-w-[560px] sm:h-[520px] md:h-[600px] lg:h-[620px] lg:max-w-[700px] xl:h-[720px]"
                    >
                        {/* Decorative Background */}
                        <div className="absolute left-1/2 top-1/2 h-[72%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F5F5F5] blur-3xl" />

                        {/* Decorative Number */}
                        <span className="absolute left-[2%] top-[2%] z-0 text-[9px] font-medium tracking-[0.3em] text-black/35 sm:text-[11px]">
                            01 — 03
                        </span>

                        {/* Back Image - Left */}
                        <motion.div
                            initial={{
                                opacity: 0,
                                x: reduceMotion ? 0 : 35,
                                rotate: 0,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                rotate: -9,
                            }}
                            transition={{
                                ...imageTransition,
                                delay: 0.15,
                            }}
                            className="absolute left-[4%] top-[12%] z-10 h-[59%] w-[46%] overflow-hidden border-[5px] border-white bg-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:left-[5%] sm:top-[12%] sm:h-[65%] sm:w-[48%] sm:border-[9px]"
                        >
                            <Image
                                src="/images/banner/banner3.webp"
                                alt="NOIR fashion editorial"
                                fill
                                priority
                                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 30vw"
                                className="object-cover"
                            />
                        </motion.div>

                        {/* Back Image - Right */}
                        <motion.div
                            initial={{
                                opacity: 0,
                                x: reduceMotion ? 0 : -35,
                                rotate: 0,
                            }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                rotate: 8,
                            }}
                            transition={{
                                ...imageTransition,
                                delay: 0.3,
                            }}
                            className="absolute right-[3%] top-[8%] z-20 h-[60%] w-[46%] overflow-hidden border-[5px] border-white bg-neutral-100 shadow-[0_20px_50px_rgba(0,0,0,0.12)] sm:right-[3%] sm:top-[8%] sm:h-[66%] sm:w-[48%] sm:border-[9px]"
                        >
                            <Image
                                src="/images/banner/banner5.webp"
                                alt="NOIR contemporary collection"
                                fill
                                priority
                                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 40vw, 30vw"
                                className="object-cover"
                            />
                        </motion.div>

                        {/* Main Image */}
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: reduceMotion ? 0 : 35,
                                scale: reduceMotion ? 1 : 0.94,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            transition={{
                                ...imageTransition,
                                delay: 0.45,
                            }}
                            className="absolute bottom-[2%] left-1/2 z-30 h-[64%] w-[55%] -translate-x-1/2 overflow-hidden border-[6px] border-white bg-neutral-100 shadow-[0_25px_65px_rgba(0,0,0,0.18)] sm:bottom-[2%] sm:h-[67%] sm:w-[57%] sm:border-[10px]"
                        >
                            <Image
                                src="/images/banner/banner6.webp"
                                alt="NOIR premium fashion collection"
                                fill
                                priority
                                sizes="(max-width: 640px) 55vw, (max-width: 1024px) 50vw, 40vw"
                                className="object-cover transition-transform duration-1000 hover:scale-105"
                            />
                        </motion.div>

                        {/* Floating Label */}
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: reduceMotion ? 0 : 12,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                delay: 0.9,
                                duration: 0.7,
                            }}
                            className="absolute bottom-[5%] right-[0%] z-40 hidden border border-black/10 bg-white/90 px-4 py-3 shadow-xl backdrop-blur-md sm:block sm:px-5 sm:py-4"
                        >
                            <span className="block text-[8px] uppercase tracking-[0.25em] text-black sm:text-[9px]">
                                NOIR Collection
                            </span>

                            <span className="mt-2 block text-xs font-medium text-gray-800 sm:text-sm">
                                Timeless By Design.
                            </span>
                        </motion.div>
                    </motion.div>
                </div>

                {/* Bottom Bar */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: reduceMotion ? 0 : 12,
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{
                        delay: 0.75,
                        duration: 0.7,
                    }}
                    className="mt-8 flex items-center justify-between gap-3 border-t border-black/10 pt-5 sm:mt-10 sm:pt-6"
                >
                    <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-black" />

                        <span className="text-[8px] font-medium uppercase tracking-[0.15em] text-black/50 sm:text-[9px] sm:tracking-[0.2em]">
                            Crafted With Intention
                        </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                        <span className="text-[8px] font-medium uppercase tracking-[0.15em] text-black/50 sm:text-[9px] sm:tracking-[0.2em]">
                            Scroll To Discover
                        </span>

                        <ArrowDown
                            size={14}
                            strokeWidth={1.5}
                            className={reduceMotion ? "text-black" : "animate-bounce text-black"}
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}