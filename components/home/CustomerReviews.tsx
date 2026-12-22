"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Star } from "lucide-react";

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
    return (
        <section className="overflow-hidden bg-white px-5 py-24 text-black sm:px-8 lg:px-12 lg:py-32">
            <div className="mx-auto max-w-[1600px]">
                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 flex flex-col justify-between gap-8 border-b border-black/10 pb-8 md:flex-row md:items-end"
                >
                    <div>
                        <span className="mb-4 block text-[10px] font-semibold uppercase tracking-[0.3em] text-black/45">
                            The NOIR Experience
                        </span>

                        <h2 className="text-4xl font-semibold tracking-[-0.06em] sm:text-5xl lg:text-7xl">
                            Words from
                            <br />
                            <span className="text-black/35">our customers.</span>
                        </h2>
                    </div>

                    <div className="flex items-center gap-4">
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

                            <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-black/45">
                                Customer satisfaction
                            </p>
                        </div>
                    </div>
                </motion.div>

                <div className="grid gap-4 md:grid-cols-3">
                    {reviews.map((review, index) => (
                        <motion.article
                            key={review.id}
                            initial={{ opacity: 0, y: 35 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{
                                duration: 0.55,
                                delay: index * 0.12,
                            }}
                            className="group flex min-h-[350px] flex-col justify-between border border-black/10 bg-white p-7 transition-all duration-500 hover:border-black hover:bg-[#F8F8F8] sm:p-9"
                        >
                            <div>
                                <div className="mb-8 flex items-center justify-between">
                                    <Quote
                                        size={27}
                                        strokeWidth={1}
                                        className="text-black/20 transition-colors duration-300 group-hover:text-black"
                                    />

                                    <div className="flex gap-1">
                                        {Array.from({ length: review.rating }).map(
                                            (_, index) => (
                                                <Star
                                                    key={index}
                                                    size={12}
                                                    fill="currentColor"
                                                    strokeWidth={0}
                                                />
                                            ),
                                        )}
                                    </div>
                                </div>

                                <p className="text-[15px] leading-8 text-black/70">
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

                            <div className="mt-9 flex items-center justify-between gap-4">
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

                                <span className="text-[9px] uppercase tracking-wider text-black/35">
                                    {review.date}
                                </span>
                            </div>
                        </motion.article>
                    ))}
                </div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-black/10 pt-7 sm:flex-row sm:items-center"
                >
                    <p className="text-xs tracking-wide text-black/45">
                        Real experiences. Timeless style. Made for you.
                    </p>

                    <a
                        href="/shop"
                        className="group inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em]"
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