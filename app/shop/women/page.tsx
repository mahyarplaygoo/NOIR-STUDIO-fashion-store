"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowDown,
    ArrowRight,
    ArrowUpRight,
} from "lucide-react";

import { products } from "@/data/products";

import ShopToolbar from "@/components/shop/ShopToolbar";
import FilterSidebar, {
    type ShopFilters,
} from "@/components/shop/FilterSidebar";
import ProductGrid from "@/components/shop/ProductGrid";

const initialFilters: ShopFilters = {
    categories: [],
    genders: [],
    sizes: [],
    colors: [],
    minPrice: 0,
    maxPrice: 300,
    inStock: false,
};

const categories = [
    { name: "All", value: "all" },
    { name: "T-Shirts", value: "T-Shirts" },
    { name: "Shirts", value: "Shirts" },
    { name: "Hoodies", value: "Hoodies" },
    { name: "Sweaters", value: "Sweaters" },
    { name: "Jackets", value: "Jackets" },
    { name: "Coats", value: "Coats" },
    { name: "Trousers", value: "Trousers" },
    { name: "Accessories", value: "Accessories" },
];

export default function WomenPage() {
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [sortBy, setSortBy] = useState("featured");
    const [filters, setFilters] = useState<ShopFilters>(initialFilters);

    const filteredProducts = useMemo(() => {
        let result = products.filter(
            (product) =>
                product.gender === "Women" ||
                product.gender === "Unisex"
        );

        if (filters.categories.length > 0) {
            result = result.filter((product) =>
                filters.categories.includes(product.category)
            );
        }

        if (filters.genders.length > 0) {
            result = result.filter((product) =>
                filters.genders.includes(product.gender) ||
                product.gender === "Unisex"
            );
        }

        result = result.filter(
            (product) =>
                product.price >= filters.minPrice &&
                product.price <= filters.maxPrice
        );

        if (filters.sizes.length > 0) {
            result = result.filter((product) =>
                filters.sizes.some((size) =>
                    product.sizes.includes(size)
                )
            );
        }

        if (filters.colors.length > 0) {
            result = result.filter((product) =>
                product.colors.some((color) =>
                    filters.colors.includes(color.name)
                )
            );
        }

        if (filters.inStock) {
            result = result.filter((product) => product.stock > 0);
        }

        switch (sortBy) {
            case "newest":
                result.sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime()
                );
                break;

            case "price-low":
                result.sort((a, b) => a.price - b.price);
                break;

            case "price-high":
                result.sort((a, b) => b.price - a.price);
                break;

            case "bestselling":
                result.sort(
                    (a, b) =>
                        Number(b.isBestSeller) -
                        Number(a.isBestSeller)
                );
                break;

            default:
                result.sort(
                    (a, b) =>
                        Number(b.isFeatured) -
                        Number(a.isFeatured)
                );
                break;
        }

        return result;
    }, [filters, sortBy]);

    const handleCategoryChange = (category: string) => {
        setFilters((prev) => ({
            ...prev,
            categories:
                category === "all" || prev.categories.includes(category)
                    ? []
                    : [category],
        }));
    };

    return (
        <main className="min-h-screen bg-white text-black">

            {/* HERO */}
            <section className="relative min-h-[620px] overflow-hidden bg-neutral-200 sm:min-h-[700px] lg:min-h-[780px]">

                <Image
                    src="/images/banner/banner-women.webp"
                    alt="NOIR Women's Collection"
                    fill
                    priority
                    sizes="100vw"
                    className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-black/20" />

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/10" />

                <div className="relative z-10 mx-auto flex min-h-[620px] max-w-[1600px] flex-col justify-between px-6 py-10 text-white sm:min-h-[700px] sm:px-12 lg:min-h-[780px] lg:px-20">

                    <div className="flex items-center justify-between border-b border-white/40 pb-5">
                        <span className="text-[10px] tracking-[0.3em] sm:text-xs">
                            NOIR STUDIO
                        </span>

                        <span className="text-[9px] tracking-[0.25em] text-white/80 sm:text-[10px]">
                            WOMEN'S COLLECTION — 2026
                        </span>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 35 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="max-w-4xl py-20"
                    >
                        <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.35em] text-white/80 sm:text-xs">
                            Elegance in every detail
                        </p>

                        <h1 className="text-6xl font-light leading-[0.95] tracking-[-0.06em] sm:text-8xl lg:text-[130px]">
                            WOMEN'S
                            <br />
                            <span className="font-serif italic font-normal">
                                Collection.
                            </span>
                        </h1>

                        <p className="mt-8 max-w-md text-sm leading-7 text-white/85 sm:text-base">
                            Effortless elegance. Timeless silhouettes.
                            Discover a new expression of contemporary femininity.
                        </p>

                        <a
                            href="#women-products"
                            className="group mt-10 inline-flex items-center gap-5 border border-white/80 px-7 py-4 text-[10px] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white hover:text-black"
                        >
                            Explore Collection

                            <ArrowRight
                                size={15}
                                className="transition-transform duration-300 group-hover:translate-x-1"
                            />
                        </a>
                    </motion.div>

                    <div className="flex items-end justify-between border-t border-white/40 pt-5">
                        <span className="text-[9px] uppercase tracking-[0.25em] text-white/70">
                            BEYOND THE ORDINARY.
                        </span>

                        <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.2em] text-white/80">
                            Scroll To Discover
                            <ArrowDown size={13} />
                        </div>
                    </div>
                </div>
            </section>

            {/* INTRO */}
            <section className="mx-auto max-w-[1600px] px-6 py-20 sm:px-12 lg:px-20 lg:py-28">

                <div className="grid gap-10 lg:grid-cols-2 lg:items-end">

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                            THE NOIR SELECTION / 02
                        </span>

                        <h2 className="mt-5 max-w-xl text-4xl font-light leading-tight tracking-[-0.04em] sm:text-5xl lg:text-6xl">
                            Beauty in
                            <br />
                            <span className="font-serif italic">
                                simplicity.
                            </span>
                        </h2>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                        className="max-w-lg text-sm leading-8 text-neutral-500 lg:justify-self-end"
                    >
                        Explore a thoughtfully curated collection of
                        contemporary womenswear. Refined essentials,
                        sophisticated details and timeless pieces
                        designed to move with you.
                    </motion.p>

                </div>
            </section>

            {/* CATEGORIES */}
            <section className="border-y border-neutral-200">
                <div className="mx-auto flex max-w-[1600px] flex-col gap-6 px-6 py-8 sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-20">

                    <div>
                        <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-400">
                            EXPLORE BY CATEGORY
                        </span>

                        <h3 className="mt-2 text-xl font-light tracking-tight">
                            Find Your Style
                        </h3>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 lg:pb-0">
                        {categories.map((category) => {
                            const active =
                                category.value === "all"
                                    ? filters.categories.length === 0
                                    : filters.categories.includes(category.value);

                            return (
                                <button
                                    key={category.value}
                                    onClick={() =>
                                        handleCategoryChange(category.value)
                                    }
                                    className={`shrink-0 border px-5 py-3 text-[10px] uppercase tracking-[0.12em] transition-all duration-300 ${
                                        active
                                            ? "border-black bg-black text-white"
                                            : "border-neutral-200 bg-white text-neutral-500 hover:border-black hover:text-black"
                                    }`}
                                >
                                    {category.name}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* PRODUCTS */}
            <section
                id="women-products"
                className="mx-auto max-w-[1600px] px-6 py-16 sm:px-12 lg:px-20 lg:py-24"
            >

                <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">

                    <div>
                        <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                            CURATED FOR YOU
                        </span>

                        <h2 className="mt-4 text-4xl font-light tracking-[-0.04em] sm:text-5xl">
                            Women's Essentials

                            <span className="ml-3 text-base font-normal text-neutral-400">
                                ({filteredProducts.length})
                            </span>
                        </h2>
                    </div>

                    <Link
                        href="/shop"
                        className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-black"
                    >
                        View All Products

                        <ArrowUpRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                    </Link>
                </div>

                <ShopToolbar
                    productCount={filteredProducts.length}
                    filtersOpen={filtersOpen}
                    onFilterToggle={() =>
                        setFiltersOpen((prev) => !prev)
                    }
                    sortBy={sortBy}
                    onSortChange={setSortBy}
                />

                <FilterSidebar
                    isOpen={filtersOpen}
                    onClose={() => setFiltersOpen(false)}
                    filters={filters}
                    onFiltersChange={setFilters}
                />

                <ProductGrid products={filteredProducts} />

            </section>

            {/* EDITORIAL */}
            <section className="relative overflow-hidden bg-[#F4F1ED]">

                <div className="mx-auto grid max-w-[1600px] lg:grid-cols-2">

                    <div className="flex flex-col justify-center px-8 py-20 sm:px-16 lg:px-20 lg:py-32">

                        <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400">
                            THE NOIR PHILOSOPHY
                        </span>

                        <h2 className="mt-7 text-5xl font-light leading-[1.05] tracking-[-0.05em] sm:text-6xl">
                            Elegance
                            <br />
                            without
                            <br />
                            <span className="font-serif italic">
                                effort.
                            </span>
                        </h2>

                        <p className="mt-7 max-w-sm text-sm leading-8 text-neutral-500">
                            True elegance is never complicated.
                            Discover pieces that celebrate individuality,
                            confidence and the beauty of simplicity.
                        </p>

                        <Link
                            href="/shop"
                            className="group mt-9 flex w-fit items-center gap-4 border-b border-black pb-3 text-[10px] uppercase tracking-[0.2em]"
                        >
                            Discover NOIR

                            <ArrowRight
                                size={15}
                                className="transition-transform duration-300 group-hover:translate-x-2"
                            />
                        </Link>

                    </div>

                    <div className="relative min-h-[400px] bg-neutral-200 lg:min-h-[650px]">
                        <Image
                            src="/images/banner/women.webp"
                            alt="NOIR Women's Editorial"
                            fill
                            sizes="(max-width: 1024px) 100vw, 50vw"
                            className="object-cover"
                        />
                    </div>

                </div>
            </section>

        </main>
    );
}