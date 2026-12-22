"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
    Search,
    X,
    ArrowUpRight,
    ArrowRight,
    TrendingUp,
    CornerDownLeft,
} from "lucide-react";

import {
    products,
    searchProducts,
    formatPrice,
} from "@/data/products";

interface SearchOverlayProps {
    open: boolean;
    onClose: () => void;
}

const popularSearches = [
    "Oversized",
    "Jackets",
    "Hoodies",
    "Minimal",
    "New Arrivals",
];

export default function SearchOverlay({
    open,
    onClose,
}: SearchOverlayProps) {
    const [query, setQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const results = query.trim() ? searchProducts(query) : [];

    const suggestions = products
        .filter((product) => product.stock > 0)
        .slice(0, 4);

    useEffect(() => {
        if (!open) return;

        const timeout = setTimeout(() => {
            inputRef.current?.focus();
        }, 150);

        return () => clearTimeout(timeout);
    }, [open]);

    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        document.addEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    const handleClose = () => {
        setQuery("");
        onClose();
    };

    const handlePopularSearch = (value: string) => {
        setQuery(value);
        inputRef.current?.focus();
    };

    return (
        <AnimatePresence>
            {open && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-[5px]"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            handleClose();
                        }
                    }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: -35, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -25, scale: 0.99 }}
                        transition={{
                            duration: 0.35,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="mx-auto max-h-[90dvh] w-full max-w-[1100px] overflow-y-auto bg-white shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-black/[0.08] px-5 py-5 sm:px-10">
                            <Link
                                href="/"
                                onClick={handleClose}
                                className="text-[23px] font-black tracking-[-0.09em]"
                            >
                                NOIR
                            </Link>

                            <div className="flex items-center gap-3">
                                <span className="hidden text-[9px] uppercase tracking-[0.2em] text-black/35 sm:block">
                                    Search Collection
                                </span>

                                <button
                                    onClick={handleClose}
                                    aria-label="Close search"
                                    className="flex h-10 w-10 items-center justify-center border border-black/10 transition-all duration-300 hover:bg-black hover:text-white"
                                >
                                    <X size={19} strokeWidth={1.5} />
                                </button>
                            </div>
                        </div>

                        {/* Search Input */}
                        <div className="px-5 pt-9 sm:px-10 sm:pt-12">
                            <div className="mb-5 flex items-center gap-2 text-[9px] font-medium uppercase tracking-[0.25em] text-black/35">
                                <Search size={13} />
                                Find your style
                            </div>

                            <div className="group flex items-center border-b border-black/20 pb-4 transition-colors focus-within:border-black">
                                <Search
                                    size={23}
                                    strokeWidth={1.4}
                                    className="mr-4 shrink-0 text-black/35 transition-colors group-focus-within:text-black"
                                />

                                <input
                                    ref={inputRef}
                                    type="text"
                                    value={query}
                                    onChange={(event) =>
                                        setQuery(event.target.value)
                                    }
                                    placeholder="What are you looking for?"
                                    className="min-w-0 flex-1 bg-transparent text-lg font-light tracking-tight text-black outline-none placeholder:text-black/25 sm:text-2xl"
                                />

                                {query && (
                                    <button
                                        onClick={() => setQuery("")}
                                        aria-label="Clear search"
                                        className="ml-3 text-black/35 transition-colors hover:text-black"
                                    >
                                        <X size={19} />
                                    </button>
                                )}
                            </div>

                            <div className="mt-3 flex items-center justify-between">
                                <span className="text-[9px] text-black/35">
                                    Search products, categories and collections
                                </span>

                                <span className="hidden items-center gap-2 text-[9px] uppercase tracking-wider text-black/30 sm:flex">
                                    <kbd className="border border-black/10 px-2 py-1">
                                        ESC
                                    </kbd>
                                    to close
                                </span>
                            </div>
                        </div>

                        {/* Search Content */}
                        <div className="px-5 pb-10 pt-10 sm:px-10">
                            {!query.trim() ? (
                                <>
                                    {/* Popular Searches */}
                                    <div className="mb-10">
                                        <div className="mb-5 flex items-center gap-2">
                                            <TrendingUp
                                                size={15}
                                                strokeWidth={1.5}
                                            />
                                            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                                                Popular Searches
                                            </h3>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            {popularSearches.map(
                                                (item, index) => (
                                                    <motion.button
                                                        key={item}
                                                        initial={{
                                                            opacity: 0,
                                                            y: 8,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            y: 0,
                                                        }}
                                                        transition={{
                                                            delay: index * 0.05,
                                                        }}
                                                        onClick={() =>
                                                            handlePopularSearch(
                                                                item
                                                            )
                                                        }
                                                        className="group flex items-center gap-2 border border-black/10 px-4 py-2.5 text-[10px] uppercase tracking-wider text-black/60 transition-all duration-300 hover:border-black hover:bg-black hover:text-white"
                                                    >
                                                        {item}
                                                        <ArrowUpRight
                                                            size={12}
                                                            className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                                        />
                                                    </motion.button>
                                                )
                                            )}
                                        </div>
                                    </div>

                                    {/* Suggested Products */}
                                    <div>
                                        <div className="mb-5 flex items-center justify-between">
                                            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                                                Trending Now
                                            </h3>

                                            <span className="text-[9px] uppercase tracking-wider text-black/35">
                                                Featured Selection
                                            </span>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
                                            {suggestions.map(
                                                (product, index) => (
                                                    <motion.div
                                                        key={product.id}
                                                        initial={{
                                                            opacity: 0,
                                                            y: 15,
                                                        }}
                                                        animate={{
                                                            opacity: 1,
                                                            y: 0,
                                                        }}
                                                        transition={{
                                                            delay: index * 0.06,
                                                        }}
                                                    >
                                                        <Link
                                                            href={`/product/${product.slug}`}
                                                            onClick={handleClose}
                                                            className="group block"
                                                        >
                                                            <div className="relative aspect-[3/4] overflow-hidden bg-[#F3F3F3]">
                                                                <Image
                                                                    src={
                                                                        product.thumbnail
                                                                    }
                                                                    alt={
                                                                        product.name
                                                                    }
                                                                    fill
                                                                    sizes="(max-width: 640px) 45vw, 220px"
                                                                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                                />

                                                                <div className="absolute bottom-3 right-3 flex h-8 w-8 translate-y-2 items-center justify-center bg-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                                                                    <ArrowUpRight
                                                                        size={
                                                                            15
                                                                        }
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="pt-3">
                                                                <p className="text-[8px] uppercase tracking-[0.15em] text-black/40">
                                                                    {
                                                                        product.category
                                                                    }
                                                                </p>

                                                                <h4 className="mt-1 truncate text-[11px] font-medium text-black">
                                                                    {
                                                                        product.name
                                                                    }
                                                                </h4>

                                                                <p className="mt-1 text-[11px] text-black/60">
                                                                    {formatPrice(
                                                                        product.price
                                                                    )}
                                                                </p>
                                                            </div>
                                                        </Link>
                                                    </motion.div>
                                                )
                                            )}
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* Results Header */}
                                    <div className="mb-6 flex items-center justify-between">
                                        <div>
                                            <h3 className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                                                Search Results
                                            </h3>

                                            <p className="mt-1 text-[10px] text-black/40">
                                                {results.length}{" "}
                                                {results.length === 1
                                                    ? "product"
                                                    : "products"}{" "}
                                                found
                                            </p>
                                        </div>

                                        <button
                                            onClick={() => setQuery("")}
                                            className="text-[9px] uppercase tracking-[0.15em] text-black/45 transition-colors hover:text-black"
                                        >
                                            Clear Search
                                        </button>
                                    </div>

                                    {/* Results */}
                                    {results.length > 0 ? (
                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                            {results.map((product, index) => (
                                                <motion.div
                                                    key={product.id}
                                                    initial={{
                                                        opacity: 0,
                                                        y: 12,
                                                    }}
                                                    animate={{
                                                        opacity: 1,
                                                        y: 0,
                                                    }}
                                                    transition={{
                                                        delay: Math.min(
                                                            index * 0.04,
                                                            0.2
                                                        ),
                                                    }}
                                                >
                                                    <Link
                                                        href={`/product/${product.slug}`}
                                                        onClick={handleClose}
                                                        className="group flex gap-4 border border-black/[0.07] p-3 transition-all duration-300 hover:border-black/25"
                                                    >
                                                        <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-[#F3F3F3]">
                                                            <Image
                                                                src={
                                                                    product.thumbnail
                                                                }
                                                                alt={
                                                                    product.name
                                                                }
                                                                fill
                                                                sizes="80px"
                                                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                                                            />
                                                        </div>

                                                        <div className="flex min-w-0 flex-1 flex-col justify-center">
                                                            <span className="text-[8px] uppercase tracking-[0.15em] text-black/40">
                                                                {
                                                                    product.category
                                                                }
                                                            </span>

                                                            <h4 className="mt-1 line-clamp-2 text-[12px] font-medium text-black transition-colors group-hover:text-black/55">
                                                                {product.name}
                                                            </h4>

                                                            <span className="mt-2 text-[11px] text-black/60">
                                                                {formatPrice(
                                                                    product.price
                                                                )}
                                                            </span>
                                                        </div>

                                                        <div className="flex items-center pr-2">
                                                            <ArrowUpRight
                                                                size={16}
                                                                className="text-black/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black"
                                                            />
                                                        </div>
                                                    </Link>
                                                </motion.div>
                                            ))}
                                        </div>
                                    ) : (
                                        <motion.div
                                            initial={{
                                                opacity: 0,
                                                y: 10,
                                            }}
                                            animate={{
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            className="flex flex-col items-center justify-center border border-dashed border-black/15 py-16 text-center"
                                        >
                                            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F5F5]">
                                                <Search
                                                    size={22}
                                                    strokeWidth={1.3}
                                                    className="text-black/40"
                                                />
                                            </div>

                                            <h3 className="text-sm font-medium">
                                                No products found
                                            </h3>

                                            <p className="mt-2 max-w-[260px] text-[11px] leading-6 text-black/40">
                                                We couldn't find anything
                                                matching "{query}". Try another
                                                keyword.
                                            </p>

                                            <button
                                                onClick={() => setQuery("")}
                                                className="mt-6 flex items-center gap-2 bg-black px-5 py-3 text-[9px] uppercase tracking-[0.15em] text-white transition-colors hover:bg-black/75"
                                            >
                                                Explore Products
                                                <ArrowRight size={13} />
                                            </button>
                                        </motion.div>
                                    )}
                                </>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="flex items-center justify-between border-t border-black/[0.07] px-5 py-5 sm:px-10">
                            <p className="text-[8px] uppercase tracking-[0.2em] text-black/35">
                                NOIR STUDIO — Beyond The Ordinary
                            </p>

                            <div className="flex items-center gap-2 text-[9px] text-black/35">
                                <CornerDownLeft size={12} />
                                <span>Discover your style</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}