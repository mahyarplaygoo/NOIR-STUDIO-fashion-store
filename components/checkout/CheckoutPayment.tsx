"use client";

import { motion } from "framer-motion";
import { Check, CreditCard, Wallet } from "lucide-react";

interface CheckoutPaymentProps {
    value: "card" | "paypal";
    onChange: (value: "card" | "paypal") => void;
}

export default function CheckoutPayment({
    value,
    onChange,
}: CheckoutPaymentProps) {
    const options = [
        {
            id: "card" as const,
            title: "Credit / Debit Card",
            description: "Visa, Mastercard and American Express",
            icon: CreditCard,
        },
        {
            id: "paypal" as const,
            title: "PayPal",
            description: "Pay securely with your PayPal account",
            icon: Wallet,
        },
    ];

    return (
        <section>
            <div className="mb-6 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center bg-neutral-100">
                    <CreditCard size={15} />
                </div>

                <div>
                    <h2 className="text-base font-semibold">
                        Payment method
                    </h2>

                    <p className="mt-1 text-[10px] text-neutral-400">
                        Select your preferred payment method.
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
                            className={`flex w-full items-center gap-4 border p-5 text-left transition-colors duration-300 ${
                                selected
                                    ? "border-black bg-neutral-50"
                                    : "border-neutral-200 hover:border-neutral-400"
                            }`}
                        >
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-white">
                                <Icon size={17} strokeWidth={1.4} />
                            </div>

                            <div className="min-w-0 flex-1">
                                <span className="block text-xs font-semibold">
                                    {option.title}
                                </span>

                                <span className="mt-2 block text-[9px] text-neutral-400">
                                    {option.description}
                                </span>
                            </div>

                            <div
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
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

            <div className="mt-5 border border-neutral-200 bg-neutral-50 p-4">
                <p className="text-[10px] leading-6 text-neutral-500">
                    Payment details will be collected securely through the
                    selected payment provider. This checkout preview does not
                    process real payments.
                </p>
            </div>
        </section>
    );
}