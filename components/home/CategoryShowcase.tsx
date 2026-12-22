"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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
    return (
        <section className="bg-white px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-[1600px]">

                {/* Header */}
                <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end lg:mb-14">
                    <div>
                        <motion.span
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="text-[10px] font-medium uppercase tracking-[0.3em] text-black/40"
                        >
                            Explore NOIR
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                            className="mt-4 text-4xl font-medium tracking-[-0.06em] text-black sm:text-5xl lg:text-6xl"
                        >
                            Find Your <span className="font-light italic">Style.</span>
                        </motion.h2>
                    </div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="max-w-[320px] text-xs leading-6 text-black/45"
                    >
                        Discover thoughtfully curated pieces designed to
                        complement your individuality.
                    </motion.p>
                </div>

                {/* Categories */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
                        >
                            <Link
                                href={category.href}
                                className="group relative block h-[480px] overflow-hidden bg-[#EAE8E3] sm:h-[420px] lg:h-[550px]"
                            >
                                <Image
                                    src={category.image}
                                    alt={category.name}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                                />

                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent transition-opacity duration-500 group-hover:from-black/75" />

                                {/* Top Label */}
                                <div className="absolute left-6 top-6">
                                    <span className="text-[9px] font-medium uppercase tracking-[0.2em] text-white/80">
                                        0{category.id} / 03
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-7 sm:p-8">
                                    <div>
                                        <p className="mb-3 text-[9px] uppercase tracking-[0.22em] text-white/65">
                                            {category.subtitle}
                                        </p>

                                        <h3 className="text-3xl font-medium tracking-[-0.04em] text-white sm:text-4xl">
                                            {category.name}
                                        </h3>
                                    </div>

                                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 text-white transition-all duration-500 group-hover:border-white group-hover:bg-white group-hover:text-black">
                                        <ArrowUpRight
                                            size={19}
                                            strokeWidth={1.5}
                                            className="transition-transform duration-300 group-hover:rotate-45"
                                        />
                                    </span>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}