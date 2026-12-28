"use client";

import { useEffect, useState } from "react";

import Image from "next/image";
import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "framer-motion";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const images = [
    "/images/banner/auth-banner.jpg",
    "/images/banner/banner-men.webp",
    "/images/banner/banner-women.webp",
];

export default function RegisterVisual() {
    const shouldReduceMotion = useReducedMotion();

    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((previous) => (previous + 1) % images.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-[100svh] w-full overflow-hidden bg-neutral-950 lg:h-full lg:min-h-screen">

            {/* Image Slider */}
            <AnimatePresence mode="sync" initial={false}>
                <motion.div
                    key={activeSlide}
                    initial={
                        shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 1.06, x: 25 }
                    }
                    animate={{
                        opacity: 1,
                        scale: 1,
                        x: 0,
                    }}
                    exit={
                        shouldReduceMotion
                            ? { opacity: 0 }
                            : {
                                opacity: 0,
                                scale: 1.03,
                                x: -25,
                            }
                    }
                    transition={{
                        duration: shouldReduceMotion ? 0 : 1,
                        ease: "easeInOut",
                    }}
                    className="absolute inset-0"
                >
                    <Image
                        src={images[activeSlide]}
                        alt="NOIR fashion editorial"
                        fill
                        priority={activeSlide === 0}
                        sizes="(max-width: 1023px) 100vw, 50vw"
                        quality={75}
                        className="object-cover object-center"
                    />
                </motion.div>
            </AnimatePresence>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/35 sm:bg-black/30" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-between px-6 py-8 text-white sm:px-10 sm:py-10 lg:px-10 lg:py-12 xl:px-16 xl:py-16">

                {/* Header */}
                <div className="flex items-center justify-between gap-4">

                    <span className="text-[9px] font-semibold uppercase tracking-[0.3em] sm:text-[10px] sm:tracking-[0.35em]">
                        NOIR STUDIO
                    </span>

                    <span className="text-[9px] uppercase tracking-[0.15em] text-white/70 sm:tracking-[0.2em]">
                        EST. 2026
                    </span>

                </div>

                {/* Main Content */}
                <motion.div
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="w-full max-w-xl"
                >
                    <span className="text-[8px] font-semibold uppercase tracking-[0.25em] text-white/75 sm:text-[9px] sm:tracking-[0.35em]">
                        A DIFFERENT PERSPECTIVE
                    </span>

                    <h2 className="mt-5 text-5xl font-medium leading-[1.05] tracking-[-0.06em] min-[400px]:text-6xl sm:mt-7 sm:text-6xl md:text-7xl lg:text-5xl xl:text-7xl">
                        Style is
                        <br />
                        <span className="font-serif italic">
                            a statement.
                        </span>
                    </h2>

                    <p className="mt-5 max-w-sm text-[11px] leading-6 text-white/80 sm:mt-7 sm:text-xs sm:leading-7">
                        Discover timeless essentials, carefully selected
                        collections and a style that speaks for itself.
                    </p>

                    <Link
                        href="/shop"
                        className="group mt-7 inline-flex items-center gap-4 border-b border-white/50 pb-3 text-[9px] font-semibold uppercase tracking-[0.18em] transition-colors hover:border-white sm:mt-10 sm:gap-5 sm:tracking-[0.2em]"
                    >
                        Explore collection

                        <ArrowUpRight
                            size={15}
                            className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>
                </motion.div>

                {/* Footer */}
                <div className="flex items-center justify-between gap-3 text-[7px] uppercase tracking-[0.15em] text-white/65 sm:text-[8px] sm:tracking-[0.2em]">

                    <span className="whitespace-nowrap">
                        Beyond the ordinary.
                    </span>

                    <div className="flex shrink-0 items-center gap-2 sm:gap-3">

                        <span className="whitespace-nowrap">
                            0{activeSlide + 1} — 0{images.length}
                        </span>

                        <div className="flex items-center gap-1 sm:gap-1.5">
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    type="button"
                                    onClick={() => setActiveSlide(index)}
                                    aria-label={`Go to slide ${index + 1}`}
                                    aria-current={
                                        activeSlide === index ? "true" : undefined
                                    }
                                    className="flex h-6 items-center justify-center px-0.5"
                                >
                                    <span
                                        className={`block h-[2px] transition-all duration-500 ${
                                            activeSlide === index
                                                ? "w-5 bg-white sm:w-6"
                                                : "w-2.5 bg-white/40 hover:bg-white/70 sm:w-3"
                                        }`}
                                    />
                                </button>
                            ))}
                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}