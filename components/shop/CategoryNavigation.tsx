"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const categories = [
    { name: "All Products", value: "all", type: "all" },
    { name: "Men", value: "men", type: "gender" },
    { name: "Women", value: "women", type: "gender" },
    { name: "T-Shirts", value: "T-Shirts", type: "category" },
    { name: "Shirts", value: "Shirts", type: "category" },
    { name: "Hoodies", value: "Hoodies", type: "category" },
    { name: "Sweaters", value: "Sweaters", type: "category" },
    { name: "Outerwear", value: "Outerwear", type: "category" },
    { name: "Jackets", value: "Jackets", type: "category" },
    { name: "Coats", value: "Coats", type: "category" },
    { name: "Trousers", value: "Trousers", type: "category" },
    { name: "Accessories", value: "Accessories", type: "category" },
] as const;

export default function CategoryNavigation() {
    const searchParams = useSearchParams();

    const activeCategory = searchParams.get("category");
    const activeGender = searchParams.get("gender");

    return (
        <section className="border-b border-black/10 bg-white">
            <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-16">
                <div className="flex items-center justify-between gap-8 py-7">

                    <div className="hidden shrink-0 flex-col gap-1 sm:flex">
                        <span className="text-[9px] uppercase tracking-[0.25em] text-black/35">
                            Explore
                        </span>

                        <span className="text-xs font-medium uppercase tracking-[0.12em]">
                            Categories
                        </span>
                    </div>

                    <div className="scrollbar-none flex min-w-0 flex-1 items-center gap-7 overflow-x-auto sm:justify-end sm:gap-8 lg:gap-10">
                        {categories.map((category, index) => {
                            const isActive =
                                category.type === "all"
                                    ? !activeCategory && !activeGender
                                    : category.type === "gender"
                                      ? activeGender === category.value
                                      : activeCategory === category.value;

                            const href =
                                category.type === "all"
                                    ? "/shop"
                                    : category.type === "gender"
                                      ? `/shop?gender=${category.value}`
                                      : `/shop?category=${encodeURIComponent(category.value)}`;

                            return (
                                <motion.div
                                    key={category.value}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.035,
                                    }}
                                    className="shrink-0"
                                >
                                    <Link
                                        href={href}
                                        scroll={false}
                                        className={`group relative block py-2 text-[10px] font-medium uppercase tracking-[0.16em] transition-colors duration-300 sm:text-[11px] ${
                                            isActive
                                                ? "text-black"
                                                : "text-black/40 hover:text-black"
                                        }`}
                                    >
                                        {category.name}

                                        <motion.span
                                            initial={false}
                                            animate={{
                                                scaleX: isActive ? 1 : 0,
                                            }}
                                            transition={{
                                                duration: 0.3,
                                                ease: "easeOut",
                                            }}
                                            className="absolute -bottom-1 left-0 h-px w-full origin-left bg-black"
                                        />
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}