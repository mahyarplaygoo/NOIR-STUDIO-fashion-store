"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
    Star,
    ThumbsUp,
    MessageCircle,
    ChevronDown,
    PenLine,
    X,
    Check,
    Quote,
} from "lucide-react";

import type { Product } from "@/types/product";

interface ProductReviewsProps {
    product: Product;
}

interface Review {
    id: number;
    name: string;
    date: string;
    rating: number;
    title: string;
    comment: string;
    verified: boolean;
    helpful: number;
}

const initialReviews: Review[] = [
    {
        id: 1,
        name: "Alexander M.",
        date: "December 12, 2026",
        rating: 5,
        title: "Exceptional quality",
        comment:
            "The quality is honestly incredible. The fabric feels premium, the fit is exactly what I expected, and the attention to detail is impressive. Definitely one of my favorite purchases.",
        verified: true,
        helpful: 24,
    },
    {
        id: 2,
        name: "Sophie L.",
        date: "December 08, 2026",
        rating: 5,
        title: "Exactly what I wanted",
        comment:
            "Beautiful design and amazing quality. It looks even better in person. The packaging was also a really nice touch.",
        verified: true,
        helpful: 18,
    },
    {
        id: 3,
        name: "Daniel R.",
        date: "November 29, 2026",
        rating: 4,
        title: "Great fit and material",
        comment:
            "Really happy with this purchase. The material feels soft and durable. I would definitely recommend it.",
        verified: true,
        helpful: 12,
    },
];

const ratingDistribution = [
    { stars: 5, percentage: 78 },
    { stars: 4, percentage: 16 },
    { stars: 3, percentage: 4 },
    { stars: 2, percentage: 1 },
    { stars: 1, percentage: 1 },
];

function Stars({
    rating,
    size = 14,
}: {
    rating: number;
    size?: number;
}) {
    return (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    size={size}
                    strokeWidth={1.5}
                    className={
                        star <= rating
                            ? "fill-black text-black"
                            : "fill-transparent text-neutral-300"
                    }
                />
            ))}
        </div>
    );
}

export default function ProductReviews({
    product,
}: ProductReviewsProps) {
    const [reviews, setReviews] = useState(initialReviews);
    const [sortBy, setSortBy] = useState("newest");
    const [writeOpen, setWriteOpen] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const [form, setForm] = useState({
        name: "",
        rating: 5,
        title: "",
        comment: "",
    });

    const sortedReviews = useMemo(() => {
        const result = [...reviews];

        if (sortBy === "highest") {
            result.sort((a, b) => b.rating - a.rating);
        }

        if (sortBy === "lowest") {
            result.sort((a, b) => a.rating - b.rating);
        }

        if (sortBy === "helpful") {
            result.sort((a, b) => b.helpful - a.helpful);
        }

        return result;
    }, [reviews, sortBy]);

    const averageRating =
        reviews.reduce((sum, review) => sum + review.rating, 0) /
        reviews.length;

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!form.name.trim() || !form.comment.trim()) return;

        const newReview: Review = {
            id: Date.now(),
            name: form.name.trim(),
            date: new Date().toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
            }),
            rating: form.rating,
            title: form.title.trim() || "My experience",
            comment: form.comment.trim(),
            verified: false,
            helpful: 0,
        };

        setReviews((previous) => [newReview, ...previous]);

        setForm({
            name: "",
            rating: 5,
            title: "",
            comment: "",
        });

        setWriteOpen(false);
        setSubmitted(true);

        window.setTimeout(() => setSubmitted(false), 3500);
    };

    return (
        <section
            id="product-reviews"
            className="border-t border-neutral-200 bg-white"
        >
            <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end"
                >
                    <div>
                        <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
                            Customer experiences
                        </span>

                        <h2 className="text-4xl font-medium tracking-[-0.06em] sm:text-5xl lg:text-6xl">
                            What they
                            <span className="ml-3 font-serif italic font-normal">
                                say.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-md text-sm leading-7 text-neutral-500">
                            Real experiences from people who chose to make
                            this piece part of their everyday wardrobe.
                        </p>
                    </div>

                    <button
                        onClick={() => setWriteOpen(true)}
                        className="group flex h-12 items-center justify-center gap-3 self-start bg-black px-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 md:self-auto"
                    >
                        <PenLine size={14} />
                        Write a review
                    </button>
                </motion.div>

                {/* Rating Overview */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mb-16 grid grid-cols-1 gap-10 border-y border-neutral-200 py-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16"
                >
               
                    <div className="flex flex-col justify-center">
                        <div className="flex items-end gap-3">
                            <span className="text-7xl font-medium tracking-[-0.08em]">
                                {averageRating.toFixed(1)}
                            </span>

                            <span className="mb-3 text-xs text-neutral-400">
                                / 5.0
                            </span>
                        </div>

                        <Stars rating={Math.round(averageRating)} size={18} />

                        <p className="mt-4 text-xs text-neutral-500">
                            Based on{" "}
                            <span className="font-semibold text-black">
                                {product.reviewsCount + reviews.length} reviews
                            </span>
                        </p>
                    </div>

                   
                    <div className="flex flex-col justify-center gap-3">
                        {ratingDistribution.map((item) => (
                            <div
                                key={item.stars}
                                className="flex items-center gap-4"
                            >
                                <span className="w-8 text-xs text-neutral-500">
                                    {item.stars} ★
                                </span>

                                <div className="h-[5px] flex-1 overflow-hidden bg-neutral-100">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{
                                            width: `${item.percentage}%`,
                                        }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.9,
                                            delay: item.stars * 0.06,
                                            ease: "easeOut",
                                        }}
                                        className="h-full bg-black"
                                    />
                                </div>

                                <span className="w-9 text-right text-[10px] text-neutral-400">
                                    {item.percentage}%
                                </span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                
                <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h3 className="text-lg font-medium tracking-tight">
                            Customer reviews
                        </h3>

                        <p className="mt-1 text-[11px] text-neutral-400">
                            Showing {reviews.length} customer experiences
                        </p>
                    </div>

                    <div className="relative">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="h-10 appearance-none border border-neutral-200 bg-white pl-4 pr-10 text-[10px] font-medium uppercase tracking-wider outline-none transition-colors hover:border-black"
                        >
                            <option value="newest">Most recent</option>
                            <option value="helpful">Most helpful</option>
                            <option value="highest">Highest rated</option>
                            <option value="lowest">Lowest rated</option>
                        </select>

                        <ChevronDown
                            size={13}
                            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2"
                        />
                    </div>
                </div>

                
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <AnimatePresence mode="popLayout">
                        {sortedReviews.map((review, index) => (
                            <motion.article
                                layout
                                key={review.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{
                                    duration: 0.35,
                                    delay: index * 0.04,
                                }}
                                className="group border border-neutral-200 p-6 transition-colors duration-300 hover:border-neutral-400 sm:p-8"
                            >
                                <div className="mb-6 flex items-start justify-between gap-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-neutral-100 text-sm font-medium">
                                            {review.name.charAt(0).toUpperCase()}
                                        </div>

                                        <div>
                                            <h4 className="text-sm font-semibold">
                                                {review.name}
                                            </h4>

                                            <div className="mt-1 flex flex-wrap items-center gap-2">
                                                {review.verified && (
                                                    <span className="flex items-center gap-1 text-[9px] font-medium uppercase tracking-wider text-neutral-500">
                                                        <Check size={10} />
                                                        Verified buyer
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    <span className="text-[10px] text-neutral-400">
                                        {review.date}
                                    </span>
                                </div>

                                <Stars rating={review.rating} />

                                <h5 className="mt-5 text-base font-semibold tracking-tight">
                                    {review.title}
                                </h5>

                                <p className="mt-3 text-sm leading-7 text-neutral-500">
                                    {review.comment}
                                </p>

                                <div className="mt-7 flex items-center justify-between border-t border-neutral-100 pt-5">
                                    <span className="text-[10px] text-neutral-400">
                                        Was this review helpful?
                                    </span>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setReviews((previous) =>
                                                previous.map((item) =>
                                                    item.id === review.id
                                                        ? {
                                                            ...item,
                                                            helpful: item.helpful + 1,
                                                        }
                                                        : item
                                                )
                                            );
                                        }}
                                        className="flex items-center gap-2 text-[10px] font-medium text-neutral-500 transition-colors hover:text-black"
                                    >
                                        <ThumbsUp size={13} />
                                        Helpful ({review.helpful})
                                    </button>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </div>

              
                <div className="mt-12 flex items-center justify-center gap-3 text-neutral-400">
                    <Quote size={15} strokeWidth={1.3} />
                    <span className="text-[10px] uppercase tracking-[0.2em]">
                        Made to be experienced
                    </span>
                </div>
            </div>

            
            <AnimatePresence>
                {writeOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                        onMouseDown={(e) => {
                            if (e.target === e.currentTarget) {
                                setWriteOpen(false);
                            }
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 25, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 15, scale: 0.98 }}
                            transition={{ duration: 0.3 }}
                            className="relative max-h-[90vh] w-full max-w-[520px] overflow-y-auto bg-white p-7 sm:p-10"
                        >
                            <button
                                onClick={() => setWriteOpen(false)}
                                className="absolute right-6 top-6 flex h-9 w-9 items-center justify-center border border-neutral-200 transition-colors hover:bg-black hover:text-white"
                            >
                                <X size={15} />
                            </button>

                            <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
                                Your experience
                            </span>

                            <h3 className="mt-4 text-3xl font-medium tracking-tight">
                                Write a review.
                            </h3>

                            <p className="mt-2 text-xs leading-6 text-neutral-500">
                                Share your thoughts about this product with
                                the NOIR community.
                            </p>

                            <form
                                onSubmit={handleSubmit}
                                className="mt-8 space-y-6"
                            >
                                <div>
                                    <label className="mb-3 block text-[10px] font-semibold uppercase tracking-wider">
                                        Your rating
                                    </label>

                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                type="button"
                                                onClick={() =>
                                                    setForm((previous) => ({
                                                        ...previous,
                                                        rating: star,
                                                    }))
                                                }
                                            >
                                                <Star
                                                    size={25}
                                                    strokeWidth={1.5}
                                                    className={
                                                        star <= form.rating
                                                            ? "fill-black text-black"
                                                            : "text-neutral-300"
                                                    }
                                                />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider">
                                        Your name
                                    </label>

                                    <input
                                        required
                                        value={form.name}
                                        onChange={(e) =>
                                            setForm((previous) => ({
                                                ...previous,
                                                name: e.target.value,
                                            }))
                                        }
                                        placeholder="Enter your name"
                                        className="h-12 w-full border border-neutral-200 px-4 text-sm outline-none transition-colors focus:border-black"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider">
                                        Review title
                                    </label>

                                    <input
                                        value={form.title}
                                        onChange={(e) =>
                                            setForm((previous) => ({
                                                ...previous,
                                                title: e.target.value,
                                            }))
                                        }
                                        placeholder="Summarize your experience"
                                        className="h-12 w-full border border-neutral-200 px-4 text-sm outline-none transition-colors focus:border-black"
                                    />
                                </div>

                                <div>
                                    <label className="mb-2 block text-[10px] font-semibold uppercase tracking-wider">
                                        Your review
                                    </label>

                                    <textarea
                                        required
                                        rows={4}
                                        value={form.comment}
                                        onChange={(e) =>
                                            setForm((previous) => ({
                                                ...previous,
                                                comment: e.target.value,
                                            }))
                                        }
                                        placeholder="Tell us what you think..."
                                        className="w-full resize-none border border-neutral-200 p-4 text-sm outline-none transition-colors focus:border-black"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="flex h-13 w-full items-center justify-center gap-3 bg-black text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
                                >
                                    Submit review
                                    <PenLine size={14} />
                                </button>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Success Notification */}
            <AnimatePresence>
                {submitted && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -15 }}
                        className="fixed right-5 top-5 z-[120] flex items-center gap-3 bg-black px-5 py-4 text-white shadow-2xl"
                    >
                        <Check size={17} />

                        <span className="text-xs">
                            Your review has been added successfully.
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}