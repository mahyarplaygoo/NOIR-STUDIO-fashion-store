"use client";

import { useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import { ChevronDown } from "lucide-react";

import type { Product } from "@/types/product";

interface ProductAccordionsProps {
    product: Product;
}

export default function ProductAccordions({
    product,
}: ProductAccordionsProps) {
    const [expanded, setExpanded] = useState<string | null>("description");

    const sections = [
        {
            id: "description",
            title: "Product Description",
            content: product.description,
        },
        {
            id: "details",
            title: "Product Details",
            content: `Category: ${product.category}. Gender: ${product.gender}. Product code: NR-${product.id}. Available sizes: ${product.sizes.join(", ") || "One Size"}.`,
        },
        {
            id: "shipping",
            title: "Shipping & Returns",
            content:
                "Complimentary shipping is available on orders over $150. Eligible items can be returned within 30 days according to our return policy.",
        },
    ];

    return (
        <div className="mt-8">
            {sections.map((section) => {
                const isOpen = expanded === section.id;

                return (
                    <div
                        key={section.id}
                        className="border-b border-neutral-200"
                    >
                        <button
                            onClick={() =>
                                setExpanded(isOpen ? null : section.id)
                            }
                            aria-expanded={isOpen}
                            className="flex w-full items-center justify-between py-5 text-left"
                        >
                            <span className="text-[10px] uppercase tracking-[0.15em]">
                                {section.title}
                            </span>

                            <motion.span
                                animate={{ rotate: isOpen ? 180 : 0 }}
                                transition={{ duration: 0.25 }}
                            >
                                <ChevronDown size={16} />
                            </motion.span>
                        </button>

                        <AnimatePresence initial={false}>
                            {isOpen && (
                                <motion.div
                                    initial={{
                                        height: 0,
                                        opacity: 0,
                                    }}
                                    animate={{
                                        height: "auto",
                                        opacity: 1,
                                    }}
                                    exit={{
                                        height: 0,
                                        opacity: 0,
                                    }}
                                    transition={{ duration: 0.25 }}
                                    className="overflow-hidden"
                                >
                                    <p className="max-w-xl pb-6 text-xs leading-7 text-neutral-500">
                                        {section.content}
                                    </p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}