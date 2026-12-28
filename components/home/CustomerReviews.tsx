"use client";

import { useEffect, useRef, useState } from "react";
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
    Quote,
    Star,
} from "lucide-react";

const reviews = [
    {
        id: 1,
        name: "Alex Morgan",
        role: "Verified Customer",
        initials: "AM",
        date: "December 12, 2026",
        rating: 5,
        product: "Essential Oversized T-Shirt",
        text: "The quality is exceptional. The fabric feels premium, the fit is exactly what I was looking for, and the attention to detail is impressive.",
    },
    {
        id: 2,
        name: "Sophia Bennett",
        role: "Verified Customer",
        initials: "SB",
        date: "December 08, 2026",
        rating: 5,
        product: "Minimalist Wool Coat",
        text: "Absolutely love the timeless design. It looks even better in person. NOIR has quickly become one of my favorite fashion brands.",
    },
    {
        id: 3,
        name: "Daniel Carter",
        role: "Verified Customer",
        initials: "DC",
        date: "November 29, 2026",
        rating: 5,
        product: "Classic Tailored Jacket",
        text: "Beautiful craftsmanship and a perfect fit. The packaging was also excellent. Definitely worth every penny.",
    },
];

export default function CustomerReviews() {
    const [activeIndex, setActiveIndex] = useState(0);

    const [dimensions, setDimensions] = useState({
        step: 0,
        maxDrag: 0,
    });

    const viewportRef = useRef<HTMLDivElement | null>(null);
    const trackRef = useRef<HTMLDivElement | null>(null);

    // motion.article uses HTMLElement, not HTMLDivElement.
    const cardRefs = useRef<(HTMLElement | null)[]>([]);

    const x = useMotionValue(0);
    const reduceMotion = useReducedMotion();

    const updateDimensions = () => {
        const viewport = viewportRef.current;
        const firstCard = cardRefs.current[0];
        const track = trackRef.current;

        if (!viewport || !firstCard || !track) return;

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

        const newX = -Math.min(activeIndex * step, maxDrag);

        x.set(newX);
    };

    useEffect(() => {
        updateDimensions();

        const observer = new ResizeObserver(() => {
            updateDimensions();
        });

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
            stiffness: 260,
            damping: 30,
            mass: 0.8,
            duration: reduceMotion ? 0 : undefined,
        });

        return () => controls.stop();
    }, [activeIndex, dimensions, x, reduceMotion]);

    const goToSlide = (index: number) => {
        const nextIndex = Math.max(
            0,
            Math.min(index, reviews.length - 1),
        );

        setActiveIndex(nextIndex);
    };

    const handleDragEnd = (
        _: MouseEvent | TouchEvent | PointerEvent,
        info: {
            offset: { x: number };
            velocity: { x: number };
        },
    ) => {
        if (!dimensions.step) return;

        const currentPosition = x.get();

        const projectedPosition =
            currentPosition + info.velocity.x * 0.18;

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

    const previousReview = () => {
        goToSlide(activeIndex - 1);
    };

    const nextReview = () => {
        goToSlide(activeIndex + 1);
    };

    return (
        <section className="overflow-hidden bg-white px-5 py-20 text-black sm:px-8 sm:py-24 lg:px-12 lg:py-32">
            <div className="mx-auto max-w-[1600px]">

                {/* Header */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: reduceMotion ? 0 : 0.6 }}
                    className="mb-10 flex flex-col justify-between gap-7 border-b border-black/10 pb-8 sm:mb-14 md:flex-row md:items-end"
                >
                    <div>
                        <span className="mb-4 block text-[9px] font-semibold uppercase tracking-[0.25em] text-black/45 sm:text-[10px] sm:tracking-[0.3em]">
                            The NOIR Experience
                        </span>

                        <h2 className="text-[clamp(2.5rem,8vw,5rem)] font-semibold leading-[0.95] tracking-[-0.06em] lg:text-7xl">
                            Words from
                            <br />
                            <span className="text-black/35">
                                our customers.
                            </span>
                        </h2>
                    </div>

                    {/* Rating */}
                    <div>
                        <div className="mb-1 flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, index) => (
                                <Star
                                    key={index}
                                    size={15}
                                    fill="currentColor"
                                    strokeWidth={0}
                                />
                            ))}
                        </div>

                        <p className="text-2xl font-semibold tracking-tight">
                            5.0
                            <span className="ml-2 text-sm font-normal text-black/45">
                                / 5.0
                            </span>
                        </p>

                        <p className="mt-1 text-[9px] uppercase tracking-[0.14em] text-black/45 sm:text-[10px] sm:tracking-[0.16em]">
                            Customer satisfaction
                        </p>
                    </div>
                </motion.div>

                {/* Mobile Slider */}
                <div className="md:hidden">

                    {/* Slider Viewport */}
                    <div
                        ref={viewportRef}
                        className="overflow-hidden touch-pan-y"
                    >
                        <motion.div
                            ref={trackRef}
                            drag={reduceMotion ? false : "x"}
                            dragConstraints={{
                                left: -dimensions.maxDrag,
                                right: 0,
                            }}
                            dragElastic={0.06}
                            dragMomentum={false}
                            onDragEnd={handleDragEnd}
                            style={{ x }}
                            className="flex w-max cursor-grab gap-3 pr-5 active:cursor-grabbing sm:gap-4 sm:pr-8"
                        >
                            {reviews.map((review, index) => (
                                <motion.article
                                    key={review.id}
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
                                                : 0.75,
                                    }}
                                    transition={{
                                        duration: reduceMotion ? 0 : 0.3,
                                        ease: "easeOut",
                                    }}
                                    className="flex w-[calc(100vw-64px)] max-w-[430px] shrink-0 flex-col justify-between border border-black/10 bg-white p-6 sm:w-[calc(100vw-100px)] sm:p-8"
                                >
                                    <div>
                                        {/* Card Header */}
                                        <div className="mb-7 flex items-center justify-between">
                                            <Quote
                                                size={27}
                                                strokeWidth={1}
                                                className="text-black/20"
                                            />

                                            <div className="flex gap-1">
                                                {Array.from({
                                                    length: review.rating,
                                                }).map((_, index) => (
                                                    <Star
                                                        key={index}
                                                        size={12}
                                                        fill="currentColor"
                                                        strokeWidth={0}
                                                    />
                                                ))}
                                            </div>
                                        </div>

                                        {/* Review Text */}
                                        <p className="text-[14px] leading-7 text-black/70 sm:text-[15px] sm:leading-8">
                                            “{review.text}”
                                        </p>

                                        {/* Product */}
                                        <div className="mt-7 border-t border-black/10 pt-5">
                                            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-black/40">
                                                Purchased
                                            </p>

                                            <p className="mt-2 text-xs font-medium">
                                                {review.product}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Customer */}
                                    <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-white">
                                                {review.initials}
                                            </div>

                                            <div className="min-w-0">
                                                <h3 className="truncate text-sm font-semibold">
                                                    {review.name}
                                                </h3>

                                                <p className="mt-1 text-[10px] text-black/45">
                                                    {review.role}
                                                </p>
                                            </div>
                                        </div>

                                        <span className="text-[8px] uppercase tracking-wider text-black/35">
                                            {review.date}
                                        </span>
                                    </div>
                                </motion.article>
                            ))}
                        </motion.div>
                    </div>

                    {/* Slider Footer */}
                    <div className="mt-7 flex items-center justify-between">

                        {/* Pagination */}
                        <div className="flex items-center gap-2">
                            {reviews.map((review, index) => (
                                <button
                                    key={review.id}
                                    type="button"
                                    onClick={() => goToSlide(index)}
                                    aria-label={`Go to review ${index + 1}`}
                                    aria-current={
                                        activeIndex === index
                                            ? "true"
                                            : undefined
                                    }
                                    className={`h-[3px] transition-all duration-500 ${
                                        activeIndex === index
                                            ? "w-10 bg-black"
                                            : "w-5 bg-black/15 hover:bg-black/40"
                                    }`}
                                />
                            ))}

                            <span className="ml-2 text-[10px] font-medium tracking-widest text-black/40">
                                0{activeIndex + 1} / 0{reviews.length}
                            </span>
                        </div>

                        {/* Navigation */}
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={previousReview}
                                disabled={activeIndex === 0}
                                aria-label="Previous review"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 transition-all duration-300 hover:border-black hover:bg-black hover:text-white disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-black/15 disabled:hover:bg-white disabled:hover:text-black"
                            >
                                <ArrowLeft size={16} />
                            </button>

                            <button
                                type="button"
                                onClick={nextReview}
                                disabled={activeIndex === reviews.length - 1}
                                aria-label="Next review"
                                className="flex h-10 w-10 items-center justify-center rounded-full border border-black bg-black text-white transition-all duration-300 hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-black disabled:hover:text-white"
                            >
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </div>

                    {/* Swipe Hint */}
                    <div className="mt-5 flex items-center justify-center gap-2 text-[9px] font-medium uppercase tracking-[0.17em] text-black/30">
                        <ArrowLeft size={12} />
                        <span>Drag to explore</span>
                        <ArrowRight size={12} />
                    </div>
                </div>

                {/* Desktop & Tablet Grid */}
                <div className="hidden gap-4 md:grid md:grid-cols-3">
                    {reviews.map((review, index) => (
                        <motion.article
                            key={review.id}
                            initial={reduceMotion ? false : { opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.55,
                                delay: reduceMotion ? 0 : index * 0.12,
                            }}
                            className="group flex min-h-[350px] flex-col justify-between border border-black/10 bg-white p-6 transition-all duration-500 hover:border-black hover:bg-[#F8F8F8] lg:p-9"
                        >
                            <div>
                                <div className="mb-8 flex items-center justify-between">
                                    <Quote
                                        size={27}
                                        strokeWidth={1}
                                        className="text-black/20 transition-colors duration-300 group-hover:text-black"
                                    />

                                    <div className="flex gap-1">
                                        {Array.from({
                                            length: review.rating,
                                        }).map((_, index) => (
                                            <Star
                                                key={index}
                                                size={12}
                                                fill="currentColor"
                                                strokeWidth={0}
                                            />
                                        ))}
                                    </div>
                                </div>

                                <p className="text-[14px] leading-7 text-black/70 lg:text-[15px] lg:leading-8">
                                    “{review.text}”
                                </p>

                                <div className="mt-7 border-t border-black/10 pt-5">
                                    <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-black/40">
                                        Purchased
                                    </p>

                                    <p className="mt-2 text-xs font-medium">
                                        {review.product}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-9 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-white">
                                        {review.initials}
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-semibold">
                                            {review.name}
                                        </h3>

                                        <p className="mt-1 text-[10px] text-black/45">
                                            {review.role}
                                        </p>
                                    </div>
                                </div>

                                <span className="text-[8px] uppercase tracking-wider text-black/35 lg:text-[9px]">
                                    {review.date}
                                </span>
                            </div>
                        </motion.article>
                    ))}
                </div>

                {/* Bottom Link */}
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: reduceMotion ? 0 : 0.6 }}
                    className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-black/10 pt-7 sm:flex-row sm:items-center"
                >
                    <p className="text-[11px] leading-6 tracking-wide text-black/45 sm:text-xs">
                        Real experiences. Timeless style. Made for you.
                    </p>

                    <a
                        href="/shop"
                        className="group inline-flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.16em] sm:text-[10px] sm:tracking-[0.2em]"
                    >
                        Explore the collection

                        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-black/15 transition-all duration-300 group-hover:border-black group-hover:bg-black group-hover:text-white">
                            <ArrowUpRight size={15} />
                        </span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
}