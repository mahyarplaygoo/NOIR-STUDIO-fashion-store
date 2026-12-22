"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, Package, Truck } from "lucide-react";

interface CartShippingProgressProps {
    subtotal: number;
}

const FREE_SHIPPING_LIMIT = 150;

export default function CartShippingProgress({
    subtotal,
}: CartShippingProgressProps) {
    const reduceMotion = useReducedMotion();

    const remaining = Math.max(FREE_SHIPPING_LIMIT - subtotal, 0);

    const progress = Math.min(
        (subtotal / FREE_SHIPPING_LIMIT) * 100,
        100
    );

    const unlocked = remaining === 0;

    return (
        <motion.section
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden border border-neutral-200 bg-white p-5 sm:p-7"
        >
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex items-center gap-4">
                    <motion.div
                        animate={
                            unlocked && !reduceMotion
                                ? { scale: [1, 1.08, 1] }
                                : {}
                        }
                        transition={{
                            duration: 0.7,
                            repeat: unlocked && !reduceMotion ? Infinity : 0,
                            repeatDelay: 2,
                        }}
                        className={`flex h-12 w-12 shrink-0 items-center justify-center ${
                            unlocked
                                ? "bg-black text-white"
                                : "bg-neutral-100 text-black"
                        }`}
                    >
                        {unlocked ? (
                            <Check size={19} />
                        ) : (
                            <Truck size={20} strokeWidth={1.4} />
                        )}
                    </motion.div>

                    <div>
                        <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.2em] text-neutral-400">
                            Complimentary delivery
                        </span>

                        <AnimateMessage unlocked={unlocked} remaining={remaining} />
                    </div>
                </div>

                <div className="flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.16em]">
                    <Package size={14} />

                    <span>
                        {unlocked ? "Shipping unlocked" : "Free shipping at $150"}
                    </span>
                </div>
            </div>

            <div className="mt-7">
                <div className="relative h-[3px] overflow-hidden bg-neutral-100">
                    <motion.div
                        initial={{ width: reduceMotion ? `${progress}%` : 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{
                            duration: 0.9,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute inset-y-0 left-0 bg-black"
                    />
                </div>

                <div className="mt-3 flex justify-between text-[8px] uppercase tracking-[0.15em] text-neutral-400">
                    <span>$0</span>
                    <span>$150</span>
                </div>
            </div>
        </motion.section>
    );
}

function AnimateMessage({
    unlocked,
    remaining,
}: {
    unlocked: boolean;
    remaining: number;
}) {
    return (
        <motion.p
            key={unlocked ? "unlocked" : "remaining"}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs leading-6 text-neutral-600"
        >
            {unlocked ? (
                <>
                    Your order qualifies for{" "}
                    <span className="font-semibold text-black">
                        free shipping.
                    </span>
                </>
            ) : (
                <>
                    Add{" "}
                    <span className="font-semibold text-black">
                        ${remaining.toFixed(2)}
                    </span>{" "}
                    more to unlock free shipping.
                </>
            )}
        </motion.p>
    );
}