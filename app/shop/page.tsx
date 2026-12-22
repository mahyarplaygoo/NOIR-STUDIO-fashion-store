"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { products } from "@/data/products";

import CategoryNavigation from "@/components/shop/CategoryNavigation";
import ShopHero from "@/components/shop/ShopHero";
import ShopToolbar from "@/components/shop/ShopToolbar";
import FilterSidebar, { type ShopFilters } from "@/components/shop/FilterSidebar";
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

function ShopContent() {
    const searchParams = useSearchParams();

    const categoryParam = searchParams.get("category");
    const genderParam = searchParams.get("gender");

    const [filtersOpen, setFiltersOpen] = useState(false);
    const [sortBy, setSortBy] = useState("featured");
    const [filters, setFilters] = useState<ShopFilters>(initialFilters);

    const filteredProducts = useMemo(() => {
        let result = [...products];

        if (categoryParam) {
            result = result.filter(
                (product) => product.category === categoryParam
            );
        }

        if (genderParam === "men" || genderParam === "women") {
            const gender = genderParam === "men" ? "Men" : "Women";

            result = result.filter(
                (product) =>
                    product.gender === gender ||
                    product.gender === "Unisex"
            );
        }

        if (filters.categories.length > 0) {
            result = result.filter((product) =>
                filters.categories.includes(product.category)
            );
        }

        if (filters.genders.length > 0) {
            result = result.filter(
                (product) =>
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
    }, [categoryParam, genderParam, filters, sortBy]);

    return (
        <main className="flex flex-1 flex-col">
            <ShopHero />

            <CategoryNavigation />

            <ShopToolbar
                productCount={filteredProducts.length}
                filtersOpen={filtersOpen}
                onFilterToggle={() =>
                    setFiltersOpen((previous) => !previous)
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
        </main>
    );
}

function ShopLoading() {
    return (
        <main className="flex flex-1 flex-col bg-white">
            <div className="h-[680px] animate-pulse bg-neutral-100 sm:h-[760px]" />

            <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-12">
                <div className="h-8 w-48 animate-pulse bg-neutral-100" />

                <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {Array.from({ length: 8 }).map((_, index) => (
                        <div key={index}>
                            <div className="aspect-[3/4] animate-pulse bg-neutral-100" />
                            <div className="mt-4 h-4 w-3/4 animate-pulse bg-neutral-100" />
                            <div className="mt-2 h-3 w-1/3 animate-pulse bg-neutral-100" />
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<ShopLoading />}>
            <ShopContent />
        </Suspense>
    );
}