"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, CreditCard, MapPin } from "lucide-react";

const steps = [
    {
        id: 1,
        title: "Information",
        icon: MapPin,
    },
    {
        id: 2,
        title: "Delivery",
        icon: MapPin,
    },
    {
        id: 3,
        title: "Payment",
        icon: CreditCard,
    },
];

interface CheckoutProgressProps {
    currentStep: number;
}

export default function CheckoutProgress({
    currentStep,
}: CheckoutProgressProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className="mb-12 w-full">
            <div className="relative flex items-start justify-between">

                {/* Progress Line */}
                <div className="absolute left-[16.66%] right-[16.66%] top-5 h-px bg-neutral-200">
                    <motion.div
                        className="h-full origin-left bg-black"
                        initial={false}
                        animate={{
                            scaleX: Math.max(0, (currentStep - 1) / 2),
                        }}
                        transition={
                            shouldReduceMotion
                                ? { duration: 0 }
                                : { duration: 0.4, ease: "easeInOut" }
                        }
                    />
                </div>

                {steps.map((step) => {
                    const completed = currentStep > step.id;
                    const active = currentStep === step.id;
                    const Icon = step.icon;

                    return (
                        <div
                            key={step.id}
                            className="relative z-10 flex w-1/3 flex-col items-center"
                        >
                            <motion.div
                                initial={false}
                                animate={{
                                    backgroundColor:
                                        completed || active ? "#000000" : "#ffffff",
                                    borderColor:
                                        completed || active ? "#000000" : "#e5e5e5",
                                    color:
                                        completed || active ? "#ffffff" : "#a3a3a3",
                                    scale: active ? 1.05 : 1,
                                }}
                                transition={
                                    shouldReduceMotion
                                        ? { duration: 0 }
                                        : { duration: 0.25 }
                                }
                                className="flex h-10 w-10 items-center justify-center rounded-full border"
                            >
                                {completed ? (
                                    <Check size={17} strokeWidth={2} />
                                ) : (
                                    <Icon size={17} strokeWidth={1.7} />
                                )}
                            </motion.div>

                            <span
                                className={`mt-3 text-center text-[9px] font-semibold uppercase tracking-[0.15em] transition-colors sm:text-[10px] ${
                                    active || completed
                                        ? "text-black"
                                        : "text-neutral-400"
                                }`}
                            >
                                {step.title}
                            </span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}