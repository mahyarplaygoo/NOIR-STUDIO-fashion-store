"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";

import {
    getBestSellers,
    formatPrice,
} from "@/data/products";

export default function BestSellers() {
    const products = getBestSellers().slice(0, 4);

    return (
        <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-[1600px]">

                {/* Header */}
                <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-16">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-[10px] font-medium uppercase tracking-[0.3em] text-black/40"
                        >
                            The Community Favorites
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="mt-4 text-4xl font-medium tracking-[-0.06em] text-black sm:text-5xl lg:text-6xl"
                        >
                            Best <span className="font-light italic">Sellers.</span>
                        </motion.h2>
                    </div>

                    <Link
                        href="/shop?filter=bestsellers"
                        className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-black"
                    >
                        Explore Best Sellers

                        <ArrowRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* Products */}
                {products.length > 0 ? (
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
                        {products.map((product, index) => (
                            <motion.article
                                key={product.id}
                                initial={{ opacity: 0, y: 35 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.7,
                                    delay: index * 0.1,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group"
                            >
                                {/* Image */}
                                <Link
                                    href={`/product/${product.slug}`}
                                    className="relative block aspect-[4/5] overflow-hidden bg-[#F3F3F1]"
                                >
                                    <Image
                                        src={product.thumbnail}
                                        alt={product.name}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />

                                    {/* Ranking */}
                                    <div className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white text-[10px] font-semibold text-black">
                                        0{index + 1}
                                    </div>

                                    {/* Bestseller Badge */}
                                    <div className="absolute bottom-4 left-4 bg-black px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-white">
                                        Best Seller
                                    </div>

                                    {/* Hover */}
                                    <div className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-black opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                        <ArrowUpRight size={17} />
                                    </div>
                                </Link>

                                {/* Information */}
                                <div className="pt-5">
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <p className="mb-2 text-[9px] uppercase tracking-[0.15em] text-black/40">
                                                {product.category}
                                            </p>

                                            <Link
                                                href={`/product/${product.slug}`}
                                                className="block truncate text-[12px] font-medium text-black transition-colors hover:text-black/50 sm:text-sm"
                                            >
                                                {product.name}
                                            </Link>
                                        </div>

                                        <div className="shrink-0 text-right">
                                            <p className="text-xs font-semibold text-black">
                                                {formatPrice(product.price)}
                                            </p>

                                            {product.oldPrice && (
                                                <p className="mt-1 text-[10px] text-black/35 line-through">
                                                    {formatPrice(product.oldPrice)}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Rating */}
                                    <div className="mt-4 flex items-center gap-2">
                                        <div className="flex items-center gap-0.5">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={11}
                                                    fill={
                                                        star <= Math.round(product.rating)
                                                            ? "currentColor"
                                                            : "none"
                                                    }
                                                    className={
                                                        star <= Math.round(product.rating)
                                                            ? "text-black"
                                                            : "text-black/20"
                                                    }
                                                />
                                            ))}
                                        </div>

                                        <span className="text-[10px] text-black/45">
                                            {product.rating} ({product.reviewsCount} reviews)
                                        </span>
                                    </div>

                                    {/* Colors */}
                                    <div className="mt-4 flex items-center gap-1.5">
                                        {product.colors.slice(0, 4).map((color) => (
                                            <span
                                                key={color.name}
                                                title={color.name}
                                                className="h-3 w-3 rounded-full border border-black/10"
                                                style={{
                                                    backgroundColor: color.hex,
                                                }}
                                            />
                                        ))}

                                        <span className="ml-1 text-[9px] text-black/35">
                                            {product.colors.length} Colors
                                        </span>
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center text-sm text-black/40">
                        No best sellers available.
                    </div>
                )}

                {/* Footer */}
                <div className="mt-14 border-t border-black/10 pt-8 text-center">
                    <p className="text-[9px] uppercase tracking-[0.25em] text-black/40">
                        Chosen by You. Designed by NOIR.
                    </p>
                </div>
            </div>
        </section>
    );
}