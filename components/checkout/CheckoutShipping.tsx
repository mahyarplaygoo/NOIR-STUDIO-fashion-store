"use client";

import { motion } from "framer-motion";
import { Check, Clock3, Package, Truck } from "lucide-react";

interface CheckoutShippingProps {
    value: "standard" | "express";
    onChange: (value: "standard" | "express") => void;
}

const options = [
    {
        id: "standard" as const,
        title: "Standard delivery",
        description: "Delivery within 5–7 business days",
        price: 12,
        icon: Package,
    },
    {
        id: "express" as const,
        title: "Express delivery",
        description: "Delivery within 1–3 business days",
        price: 25,
        icon: Truck,
    },
];

export default function CheckoutShipping({
    value,
    onChange,
}: CheckoutShippingProps) {
    return (
        <section>
            <div className="mb-6 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center bg-neutral-100">
                    <Truck size={15} />
                </div>

                <div>
                    <h2 className="text-base font-semibold">
                        Delivery method
                    </h2>

                    <p className="mt-1 text-[10px] text-neutral-400">
                        Choose how your order arrives.
                    </p>
                </div>
            </div>

            <div className="space-y-3">
                {options.map((option) => {
                    const selected = value === option.id;
                    const Icon = option.icon;

                    return (
                        <motion.button
                            key={option.id}
                            type="button"
                            whileTap={{ scale: 0.99 }}
                            onClick={() => onChange(option.id)}
                            className={`relative flex w-full items-center gap-4 border p-5 text-left transition-colors duration-300 ${
                                selected
                                    ? "border-black bg-neutral-50"
                                    : "border-neutral-200 hover:border-neutral-400"
                            }`}
                        >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white">
                                <Icon size={17} strokeWidth={1.4} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="text-xs font-semibold">
                                        {option.title}
                                    </span>

                                    {option.id === "express" && (
                                        <span className="bg-black px-2 py-1 text-[7px] font-semibold uppercase tracking-wider text-white">
                                            Fast
                                        </span>
                                    )}
                                </div>

                                <span className="mt-2 flex items-center gap-2 text-[9px] text-neutral-400">
                                    <Clock3 size={11} />
                                    {option.description}
                                </span>
                            </div>

                            <span className="text-xs font-semibold">
                                ${option.price.toFixed(2)}
                            </span>

                            <div
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                                    selected
                                        ? "border-black bg-black text-white"
                                        : "border-neutral-300"
                                }`}
                            >
                                {selected && <Check size={11} />}
                            </div>
                        </motion.button>
                    );
                })}
            </div>
        </section>
    );
}