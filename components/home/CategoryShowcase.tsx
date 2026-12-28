"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    motion,
    useMotionValue,
    animate,
    useReducedMotion,
} from "framer-motion";

import {
    ArrowUpRight,
    ArrowLeft,
    ArrowRight,
} from "lucide-react";

const categories = [
    {
        id: 1,
        name: "MEN",
        subtitle: "Refined Essentials",
        image: "/images/categories/men.webp",
        href: "/shop?gender=men",
    },
    {
        id: 2,
        name: "WOMEN",
        subtitle: "Modern Elegance",
        image: "/images/categories/women.webp",
        href: "/shop?gender=women",
    },
    {
        id: 3,
        name: "ACCESSORIES",
        subtitle: "The Final Details",
        image: "/images/categories/accessories.webp",
        href: "/shop?category=accessories",
    },
];

export default function CategoryShowcase() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [dimensions, setDimensions] = useState({
        step: 0,
        maxDrag: 0,
    });

    const viewportRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

    const x = useMotionValue(0);
    const reduceMotion = useReducedMotion();

    const updateDimensions = () => {
        const viewport = viewportRef.current;
        const track = trackRef.current;
        const firstCard = cardRefs.current[0];

        if (!viewport || !track || !firstCard) return;

        const cardWidth = firstCard.getBoundingClientRect().width;
        const trackStyle = window.getComputedStyle(track);
        const gap = parseFloat(trackStyle.columnGap) || 0;

        const step = cardWidth + gap;
        const maxDrag = Math.max(
            0,
            track.scrollWidth - viewport.clientWidth,
        );

        setDimensions({
            step,
            maxDrag,
        });

        x.set(-Math.min(activeIndex * step, maxDrag));
    };

    useEffect(() => {
        updateDimensions();

        const observer = new ResizeObserver(updateDimensions);

        if (viewportRef.current) {
            observer.observe(viewportRef.current);
        }

        if (trackRef.current) {
            observer.observe(trackRef.current);
        }

        cardRefs.current.forEach((card) => {
            if (card) observer.observe(card);
        });

        window.addEventListener("resize", updateDimensions);

        return () => {
            observer.disconnect();
            window.removeEventListener("resize", updateDimensions);
        };
    }, []);

    useEffect(() => {
        if (!dimensions.step) return;

        const target = -Math.min(
            activeIndex * dimensions.step,
            dimensions.maxDrag,
        );

        const controls = animate(x, target, {
            type: "spring",
            stiffness: 280,
            damping: 32,
            mass: 0.8,
            duration: reduceMotion ? 0 : undefined,
        });

        return () => controls.stop();
    }, [activeIndex, dimensions, x, reduceMotion]);

    const goToSlide = (index: number) => {
        setActiveIndex(
            Math.max(0, Math.min(index, categories.length - 1)),
        );
    };

    const handleDragEnd = (
        _: MouseEvent | TouchEvent | PointerEvent,
        info: {
            offset: { x: number };
            velocity: { x: number };
        },
    ) => {
        if (!dimensions.step) return;

        const projectedPosition =
            x.get() + info.velocity.x * 0.18;

        let nextIndex = Math.round(
            Math.abs(projectedPosition) / dimensions.step,
        );

        if (Math.abs(info.offset.x) > 45) {
            if (info.offset.x < 0) {
                nextIndex = Math.max(nextIndex, activeIndex + 1);
            } else {
                nextIndex = Math.min(nextIndex, activeIndex - 1);
            }
        }

        goToSlide(nextIndex);
    };

    return (
        <section className="overflow-hidden bg-white py-20 text-black sm:py-24 lg:py-28">
            <div className="mx-auto max-w-[1600px]">

                {/* Header */}
                <div className="mb-10 flex flex-col justify-between gap-6 px-5 sm:px-8 md:flex-row md:items-end lg:mb-14 lg:px-12">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-[9px] font-semibold uppercase tracking-[0.3em] text-black/40 sm:text-[10px]"
                        >
                            Explore NOIR
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="mt-4 text-[clamp(2.5rem,7vw,5rem)] font-medium leading-[0.95] tracking-[-0.065em] text-black lg:text-6xl"
                        >
                            Find Your{" "}
                            <span className="font-light italic">
                                Style.
                            </span>
                        </motion.h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="flex items-end justify-between gap-5 md:max-w-[320px]"
                    >
                        <p className="max-w-[290px] text-[11px] leading-6 text-black/45 sm:text-xs">
                            Discover thoughtfully curated pieces designed
                            to complement your individuality.
                        </p>

                        <span className="hidden shrink-0 text-[10px] font-medium tracking-widest text-black/30 md:block">
                            01 — 03
                        </span>
                    </motion.div>
                </div>

                {/* Mobile Slider */}
                <div className="md:hidden">

                    {/* Viewport */}
                    <div
                        ref={viewportRef}
                        className="overflow-hidden touch-pan-y"
                    >
                        <motion.div
                            ref={trackRef}
                            drag="x"
                            dragConstraints={{
                                left: -dimensions.maxDrag,
                                right: 0,
                            }}
                            dragElastic={0.06}
                            dragMomentum={false}
                            onDragEnd={handleDragEnd}
                            style={{ x }}
                            className="flex w-max cursor-grab gap-3 px-5 active:cursor-grabbing sm:gap-4 sm:px-8"
                        >
                            {categories.map((category, index) => (
                                <motion.div
                                    key={category.id}
                                    ref={(element) => {
                                        cardRefs.current[index] = element;
                                    }}
                                    animate={{
                                        scale:
                                            activeIndex === index
                                                ? 1
                                                : 0.975,
                                        opacity:
                                            activeIndex === index
                                                ? 1
                                                : 0.8,
                                    }}
                                    transition={{
                                        duration: 0.3,
                                        ease: "easeOut",
                                    }}
                                    className="w-[calc(100vw-76px)] max-w-[430px] shrink-0"
                                >
                                    <CategoryCard
                                        category={category}
                                        index={index}
                                    />
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>

                    {/* Slider Controls */}
                    <div className="mt-7 flex items-center justify-between px-5 sm:px-8">

                        {/* Pagination */}
                        <div className="flex items-center gap-2">
                            {categories.map((category, index) => (
                                <button
                                    key={category.id}
                                    type="button"
                                    onClick={() => goToSlide(index)}
                                    aria-label={`Go to ${category.name} category`}
                                    aria-current={
                                        activeIndex === index
                                            ? "true"
                                            : undefined
                                    }
                                    className={`h-[3px] transition-all duration-500 ${
                                        activeIndex === index
                                            ? "w-10 bg-black"
                                            : "w-5 bg-black/15"
                                    }`}
                                />
                            ))}

                            <span className="ml-2 text-[10px] font-medium tracking-widest text-black/40">
                                0{activeIndex + 1} / 03
                            </span>
                        </div>

                        {/* Navigation */}
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => goToSlide(activeIndex - 1)}
                                disabled={activeIndex === 0}
                                aria-label="Previous category"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 transition-all duration-300 hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-black/15 disabled:hover:bg-white disabled:hover:text-black"
                            >
                                <ArrowLeft size={16} />
                            </button>

                            <button
                                type="button"
                                onClick={() => goToSlide(activeIndex + 1)}
                                disabled={activeIndex === categories.length - 1}
                                aria-label="Next category"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-black bg-black text-white transition-all duration-300 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-black disabled:hover:text-white"
                            >
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Swipe Hint */}
                    <div className="mt-5 flex items-center justify-center gap-2 text-[9px] font-medium uppercase tracking-[0.18em] text-black/30">
                        <ArrowLeft size={12} />
                        <span>Drag to explore</span>
                        <ArrowRight size={12} />
                    </div>
                </div>

                {/* Tablet & Desktop Grid */}
                <div className="hidden gap-5 px-8 md:grid md:grid-cols-2 lg:grid-cols-3 lg:px-12">
                    {categories.map((category, index) => (
                        <motion.div
                            key={category.id}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.15 }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.12,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className={
                                index === 2
                                    ? "md:col-span-2 md:mx-auto md:w-1/2 lg:col-span-1 lg:mx-0 lg:w-full"
                                    : ""
                            }
                        >
                            <CategoryCard
                                category={category}
                                index={index}
                            />
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}

/* Category Card */

function CategoryCard({
    category,
    index,
}: {
    category: (typeof categories)[number];
    index: number;
}) {
    return (
        <Link
            href={category.href}
            draggable={false}
            className="group relative block h-[430px] select-none overflow-hidden bg-[#EAE8E3] sm:h-[480px] md:h-[420px] lg:h-[550px]"
        >
            {/* Image */}
            <Image
                src={category.image}
                alt={`${category.name} collection`}
                fill
                draggable={false}
                priority={index === 0}
                sizes="(max-width: 767px) 85vw, (max-width: 1023px) 45vw, 33vw"
                className="pointer-events-none object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/5 transition-all duration-700 group-hover:from-black/85 group-hover:via-black/15" />

            {/* Top Label */}
            <div className="absolute left-5 right-5 top-5 flex items-center justify-between sm:left-7 sm:right-7 sm:top-7">
                <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/75">
                    0{category.id} / 03
                </span>

                <span className="text-[8px] font-medium uppercase tracking-[0.18em] text-white/55">
                    NOIR COLLECTION
                </span>
            </div>

            {/* Bottom Content */}
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6 sm:p-8">

                <div className="min-w-0">
                    <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.22em] text-white/65 transition-transform duration-500 group-hover:-translate-y-1">
                        {category.subtitle}
                    </p>

                    <h3 className="text-[clamp(1.7rem,5vw,2.5rem)] font-medium tracking-[-0.05em] text-white">
                        {category.name}
                    </h3>

                    <div className="mt-4 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.2em] text-white/0 transition-all duration-500 group-hover:text-white/80">
                        <span>Explore Collection</span>
                        <ArrowUpRight size={12} />
                    </div>
                </div>

                {/* Arrow Button */}
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black sm:h-12 sm:w-12">
                    <ArrowUpRight
                        size={19}
                        strokeWidth={1.5}
                        className="transition-transform duration-500 group-hover:rotate-45"
                    />
                </span>
            </div>

            {/* Hover Border */}
            <div className="pointer-events-none absolute inset-3 border border-white/0 transition-all duration-700 group-hover:border-white/25 sm:inset-4" />
        </Link>
    );
}