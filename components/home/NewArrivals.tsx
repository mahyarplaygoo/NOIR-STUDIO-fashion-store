"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import {
    getNewArrivals,
    formatPrice,
} from "@/data/products";

export default function NewArrivals() {
    const products = getNewArrivals().slice(0, 4);

    return (
        <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-[1600px]">

                {/* Header */}
                <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end lg:mb-14">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-[10px] font-medium uppercase tracking-[0.3em] text-black/40"
                        >
                            Just Arrived
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="mt-4 text-4xl font-medium tracking-[-0.06em] text-black sm:text-5xl lg:text-6xl"
                        >
                            New <span className="font-light italic tracking-[0.03em]">Arrivals.</span>
                        </motion.h2>
                    </div>

                    <Link
                        href="/shop?filter=new"
                        className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-black"
                    >
                        View All Products

                        <ArrowRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* Products Grid */}
                {products.length > 0 ? (
                    <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-7">
                        {products.map((product, index) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{
                                    duration: 0.65,
                                    delay: index * 0.1,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="group"
                            >
                                {/* Image */}
                                <Link
                                    href={`/product/${product.slug}`}
                                    className="relative block aspect-[3/4] overflow-hidden bg-[#F3F3F1]"
                                >
                                    <Image
                                        src={product.thumbnail}
                                        alt={product.name}
                                        fill
                                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                                    />

                                    {/* New Badge */}
                                    {product.isNew && (
                                        <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-black sm:left-4 sm:top-4">
                                            New Arrival
                                        </span>
                                    )}

                                    {/* Sale Badge */}
                                    {product.isOnSale && (
                                        <span className="absolute right-3 top-3 bg-black px-3 py-2 text-[8px] font-semibold uppercase tracking-[0.16em] text-white sm:right-4 sm:top-4">
                                            Sale
                                        </span>
                                    )}

                                    {/* Hover Action */}
                                    <div className="absolute bottom-4 left-4 right-4 hidden translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:block">
                                        <span className="flex h-11 items-center justify-between bg-white px-4 text-[9px] font-semibold uppercase tracking-[0.14em] text-black">
                                            Discover Product
                                            <ArrowUpRight size={15} />
                                        </span>
                                    </div>
                                </Link>

                                {/* Product Info */}
                                <div className="pt-4">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="min-w-0">
                                            <p className="mb-1.5 text-[9px] uppercase tracking-[0.14em] text-black/40">
                                                {product.category}
                                            </p>

                                            <Link
                                                href={`/product/${product.slug}`}
                                                className="block truncate text-[11px] font-medium text-black transition-colors hover:text-black/55 sm:text-[13px]"
                                            >
                                                {product.name}
                                            </Link>
                                        </div>

                                        <span className="shrink-0 text-[11px] font-semibold text-black sm:text-[13px]">
                                            {formatPrice(product.price)}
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
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="py-20 text-center text-sm text-black/40">
                        No new arrivals available.
                    </div>
                )}

                {/* Bottom Link */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="mt-14 flex justify-center border-t border-black/10 pt-8"
                >
                    <Link
                        href="/shop"
                        className="group flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-black"
                    >
                        Explore All Collections

                        <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                        />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}