"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import {
    X,
    ChevronDown,
    RotateCcw,
    Check,
} from "lucide-react";

export interface ShopFilters {
    categories: string[];
    genders: string[];
    sizes: string[];
    colors: string[];
    minPrice: number;
    maxPrice: number;
    inStock: boolean;
}

interface FilterSidebarProps {
    isOpen: boolean;
    onClose: () => void;
    filters: ShopFilters;
    onFiltersChange: (filters: ShopFilters) => void;
}

const categories = [
    "T-Shirts",
    "Shirts",
    "Hoodies",
    "Outerwear",
    "Jackets",
    "Coats",
    "Trousers",
    "Accessories",
];

const genders = ["Men", "Women", "Unisex"];

const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

const colors = [
    { name: "Black", hex: "#111111" },
    { name: "White", hex: "#FFFFFF" },
    { name: "Gray", hex: "#9CA3AF" },
    { name: "Beige", hex: "#D6C2A1" },
    { name: "Brown", hex: "#795548" },
    { name: "Navy", hex: "#1E293B" },
    { name: "Olive", hex: "#737C54" },
];

function FilterSection({
    title,
    children,
    defaultOpen = true,
}: {
    title: string;
    children: React.ReactNode;
    defaultOpen?: boolean;
}) {
    const [open, setOpen] = useState(defaultOpen);

    return (
        <div className="border-b border-black/10 py-6">
            <button
                onClick={() => setOpen(!open)}
                className="flex w-full items-center justify-between"
            >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                    {title}
                </span>

                <motion.span
                    animate={{ rotate: open ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                >
                    <ChevronDown size={15} strokeWidth={1.5} />
                </motion.span>
            </button>

            <AnimatePresence initial={false}>
                {open && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                    >
                        <div className="pt-5">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function FilterSidebar({
    isOpen,
    onClose,
    filters,
    onFiltersChange,
}: FilterSidebarProps) {
    const updateFilter = <K extends keyof ShopFilters>(
        key: K,
        value: ShopFilters[K]
    ) => {
        onFiltersChange({
            ...filters,
            [key]: value,
        });
    };

    const toggleArrayFilter = (
        key: "categories" | "genders" | "sizes" | "colors",
        value: string
    ) => {
        const current = filters[key];

        updateFilter(
            key,
            current.includes(value)
                ? current.filter((item) => item !== value)
                : [...current, value]
        );
    };

    const clearFilters = () => {
        onFiltersChange({
            categories: [],
            genders: [],
            sizes: [],
            colors: [],
            minPrice: 0,
            maxPrice: 300,
            inStock: false,
        });
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Mobile Overlay */}
                    <motion.button
                        aria-label="Close filters"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 z-[70] bg-black/40 backdrop-blur-[2px]"
                    />

                    {/* Sidebar */}
                    <motion.aside
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{
                            duration: 0.4,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="fixed bottom-0 left-0 top-0 z-[80] flex w-full max-w-[390px] flex-col bg-white shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between border-b border-black/10 px-7 py-7">
                            <div>
                                <span className="text-[9px] uppercase tracking-[0.25em] text-black/40">
                                    NOIR / SHOP
                                </span>

                                <h2 className="mt-2 text-xl font-medium tracking-tight">
                                    Filters
                                </h2>
                            </div>

                            <button
                                onClick={onClose}
                                aria-label="Close filters"
                                className="flex h-10 w-10 items-center justify-center border border-black/10 transition-colors hover:bg-black hover:text-white"
                            >
                                <X size={17} strokeWidth={1.5} />
                            </button>
                        </div>

                        {/* Filter Content */}
                        <div className="flex-1 overflow-y-auto px-7">

                            {/* Categories */}
                            <FilterSection title="Category">
                                <div className="flex flex-col gap-4">
                                    {categories.map((category) => (
                                        <label
                                            key={category}
                                            className="flex cursor-pointer items-center justify-between text-xs text-black/60 transition-colors hover:text-black"
                                        >
                                            {category}

                                            <input
                                                type="checkbox"
                                                checked={filters.categories.includes(category)}
                                                onChange={() =>
                                                    toggleArrayFilter("categories", category)
                                                }
                                                className="h-4 w-4 accent-black"
                                            />
                                        </label>
                                    ))}
                                </div>
                            </FilterSection>

                            {/* Gender */}
                            <FilterSection title="Gender">
                                <div className="flex flex-col gap-4">
                                    {genders.map((gender) => (
                                        <label
                                            key={gender}
                                            className="flex cursor-pointer items-center justify-between text-xs text-black/60 hover:text-black"
                                        >
                                            {gender}

                                            <input
                                                type="checkbox"
                                                checked={filters.genders.includes(gender)}
                                                onChange={() =>
                                                    toggleArrayFilter("genders", gender)
                                                }
                                                className="h-4 w-4 accent-black"
                                            />
                                        </label>
                                    ))}
                                </div>
                            </FilterSection>

                            {/* Price */}
                            <FilterSection title="Price Range">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="text-black/40">Minimum</span>
                                    <span className="font-medium">${filters.minPrice}</span>
                                </div>

                                <input
                                    type="range"
                                    min="0"
                                    max="300"
                                    step="5"
                                    value={filters.minPrice}
                                    onChange={(e) =>
                                        updateFilter("minPrice", Math.min(Number(e.target.value), filters.maxPrice))
                                    }
                                    className="mt-4 w-full accent-black"
                                />

                                <div className="mt-6 flex items-center justify-between text-xs">
                                    <span className="text-black/40">Maximum</span>
                                    <span className="font-medium">${filters.maxPrice}</span>
                                </div>

                                <input
                                    type="range"
                                    min="0"
                                    max="300"
                                    step="5"
                                    value={filters.maxPrice}
                                    onChange={(e) =>
                                        updateFilter("maxPrice", Math.max(Number(e.target.value), filters.minPrice))
                                    }
                                    className="mt-4 w-full accent-black"
                                />
                            </FilterSection>

                            {/* Sizes */}
                            <FilterSection title="Size">
                                <div className="grid grid-cols-4 gap-2">
                                    {sizes.map((size) => {
                                        const active = filters.sizes.includes(size);

                                        return (
                                            <button
                                                key={size}
                                                onClick={() => toggleArrayFilter("sizes", size)}
                                                className={`flex h-10 items-center justify-center border text-[10px] transition-all ${
                                                    active
                                                        ? "border-black bg-black text-white"
                                                        : "border-black/10 text-black/60 hover:border-black"
                                                }`}
                                            >
                                                {size}
                                            </button>
                                        );
                                    })}
                                </div>
                            </FilterSection>

                            {/* Colors */}
                            <FilterSection title="Color">
                                <div className="flex flex-wrap gap-4">
                                    {colors.map((color) => {
                                        const active = filters.colors.includes(color.name);

                                        return (
                                            <button
                                                key={color.name}
                                                title={color.name}
                                                onClick={() =>
                                                    toggleArrayFilter("colors", color.name)
                                                }
                                                className="group flex flex-col items-center gap-2"
                                            >
                                                <span
                                                    className={`flex h-8 w-8 items-center justify-center rounded-full border ${
                                                        active
                                                            ? "border-black p-1"
                                                            : "border-black/10"
                                                    }`}
                                                >
                                                    <span
                                                        className="h-full w-full rounded-full border border-black/10"
                                                        style={{ backgroundColor: color.hex }}
                                                    />
                                                </span>

                                                <span className="text-[9px] text-black/50">
                                                    {color.name}
                                                </span>

                                                {active && (
                                                    <Check size={10} className="sr-only" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </FilterSection>

                            {/* Availability */}
                            <FilterSection title="Availability">
                                <label className="flex cursor-pointer items-center justify-between text-xs text-black/60">
                                    In Stock Only

                                    <input
                                        type="checkbox"
                                        checked={filters.inStock}
                                        onChange={(e) =>
                                            updateFilter("inStock", e.target.checked)
                                        }
                                        className="h-4 w-4 accent-black"
                                    />
                                </label>
                            </FilterSection>
                        </div>

                        {/* Footer */}
                        <div className="border-t border-black/10 bg-white p-7">
                            <button
                                onClick={clearFilters}
                                className="mb-4 flex w-full items-center justify-center gap-2 text-[10px] uppercase tracking-[0.15em] text-black/50 transition-colors hover:text-black"
                            >
                                <RotateCcw size={12} />
                                Clear All Filters
                            </button>

                            <button
                                onClick={onClose}
                                className="flex h-12 w-full items-center justify-center bg-black text-[10px] font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-black/80"
                            >
                                View Products
                            </button>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
}