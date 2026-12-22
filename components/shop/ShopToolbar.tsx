"use client";

import { motion } from "framer-motion";
import { SlidersHorizontal, ChevronDown, LayoutGrid } from "lucide-react";
import { useState } from "react";

interface ShopToolbarProps {
    productCount: number;
    onFilterToggle: () => void;
    sortBy: string;
    onSortChange: (value: string) => void;
    filtersOpen: boolean;
}

const sortOptions = [
    { label: "Featured", value: "featured" },
    { label: "Newest Arrivals", value: "newest" },
    { label: "Price: Low to High", value: "price-low" },
    { label: "Price: High to Low", value: "price-high" },
    { label: "Best Selling", value: "bestselling" },
];

export default function ShopToolbar({
    productCount,
    onFilterToggle,
    sortBy,
    onSortChange,
    filtersOpen,
}: ShopToolbarProps) {
    const [sortOpen, setSortOpen] = useState(false);

    const selectedSort =
        sortOptions.find((option) => option.value === sortBy) ??
        sortOptions[0];

    return (
        <div className="relative z-20 border-y border-black/10 bg-white">
            <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-5 py-5 sm:px-10 lg:px-16">

                {/* Left */}
                <div className="flex items-center gap-5">
                    <motion.button
                        whileTap={{ scale: 0.96 }}
                        onClick={onFilterToggle}
                        className={`group flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.17em] transition-colors ${
                            filtersOpen ? "text-black" : "text-black/60 hover:text-black"
                        }`}
                    >
                        <SlidersHorizontal
                            size={15}
                            strokeWidth={1.5}
                        />

                        <span className="hidden sm:inline">
                            {filtersOpen ? "Hide Filters" : "Show Filters"}
                        </span>

                        <span className="sm:hidden">Filters</span>
                    </motion.button>

                    <span className="h-4 w-px bg-black/10" />

                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-black/40">
                        <LayoutGrid size={14} strokeWidth={1.5} />

                        <span>{productCount} Items</span>
                    </div>
                </div>

                {/* Right */}
                <div className="relative flex items-center gap-3">
                    <span className="hidden text-[9px] uppercase tracking-[0.2em] text-black/35 sm:block">
                        Sort By
                    </span>

                    <button
                        onClick={() => setSortOpen((prev) => !prev)}
                        className="flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.13em] text-black transition-colors hover:text-black/50"
                    >
                        {selectedSort.label}

                        <motion.span
                            animate={{ rotate: sortOpen ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                        >
                            <ChevronDown size={14} strokeWidth={1.5} />
                        </motion.span>
                    </button>

                    {/* Dropdown */}
                    {sortOpen && (
                        <>
                            <button
                                aria-label="Close sorting menu"
                                className="fixed inset-0 z-30 cursor-default"
                                onClick={() => setSortOpen(false)}
                            />

                            <motion.div
                                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                exit={{ opacity: 0, y: 8 }}
                                className="absolute right-0 top-full z-40 mt-5 w-56 border border-black/10 bg-white py-2 shadow-xl"
                            >
                                {sortOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        onClick={() => {
                                            onSortChange(option.value);
                                            setSortOpen(false);
                                        }}
                                        className={`flex w-full items-center justify-between px-5 py-3 text-left text-[10px] uppercase tracking-[0.12em] transition-colors hover:bg-black/[0.04] ${
                                            sortBy === option.value
                                                ? "font-semibold text-black"
                                                : "text-black/50"
                                        }`}
                                    >
                                        {option.label}

                                        {sortBy === option.value && (
                                            <span className="h-1 w-1 rounded-full bg-black" />
                                        )}
                                    </button>
                                ))}
                            </motion.div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}