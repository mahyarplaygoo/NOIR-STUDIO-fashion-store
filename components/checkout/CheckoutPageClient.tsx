"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { getCart, clearCart } from "@/lib/product-storage";
import type { CartItem } from "@/lib/product-storage";

import CheckoutHeader from "./CheckoutHeader";
import CheckoutProgress from "./CheckoutProgress";
import CheckoutContact, {
    type CheckoutFormData,
} from "./CheckoutContact";
import CheckoutShipping from "./CheckoutShipping";
import CheckoutPayment from "./CheckoutPayment";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import CheckoutSuccess from "./CheckoutSuccess";

const FREE_SHIPPING_LIMIT = 150;
const STANDARD_SHIPPING = 12;
const EXPRESS_SHIPPING = 25;

const initialForm: CheckoutFormData = {
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    country: "",
    city: "",
    address: "",
    apartment: "",
    postalCode: "",
    delivery: "standard",
    payment: "card",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    notes: "",
};

export default function CheckoutPageClient() {
    const [items, setItems] = useState<CartItem[]>([]);
    const [mounted, setMounted] = useState(false);
    const [form, setForm] = useState<CheckoutFormData>(initialForm);

    const [step, setStep] = useState(1);
    const [success, setSuccess] = useState(false);
    const [orderNumber, setOrderNumber] = useState("");

    // Sync cart with localStorage
    const syncCart = useCallback(() => {
        setItems(getCart());
    }, []);

    useEffect(() => {
        setMounted(true);
        syncCart();

        const handleUpdate = () => syncCart();

        window.addEventListener("noir-cart-updated", handleUpdate);
        window.addEventListener("storage", handleUpdate);

        return () => {
            window.removeEventListener("noir-cart-updated", handleUpdate);
            window.removeEventListener("storage", handleUpdate);
        };
    }, [syncCart]);

    // Calculate subtotal
    const subtotal = useMemo(() => {
        return items.reduce(
            (total, item) => total + item.price * item.quantity,
            0
        );
    }, [items]);

    // Calculate shipping
    const shipping = useMemo(() => {
        if (form.delivery === "express") {
            return EXPRESS_SHIPPING;
        }

        return subtotal >= FREE_SHIPPING_LIMIT
            ? 0
            : STANDARD_SHIPPING;
    }, [subtotal, form.delivery]);

    const total = subtotal + shipping;

    // Update form fields
    const updateField = useCallback(
        (field: keyof CheckoutFormData, value: string) => {
            setForm((previous) => ({
                ...previous,
                [field]: value,
            }));
        },
        []
    );

    // Handle checkout steps
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (items.length === 0) return;

        if (step === 1) {
            setStep(2);
            return;
        }

        if (step === 2) {
            setStep(3);
            return;
        }

        // Demo checkout completion
        const reference = `NOIR-${Date.now().toString().slice(-8)}`;

        setOrderNumber(reference);

        // Clear cart only after checkout completion
        clearCart();
        setItems([]);

        // Show success screen
        setSuccess(true);
    };

    // Loading state
    if (!mounted) {
        return (
            <main className="min-h-screen bg-white">
                <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
                    <div className="h-10 w-52 animate-pulse bg-neutral-100" />

                    <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_390px]">
                        <div className="h-[600px] animate-pulse bg-neutral-50" />
                        <div className="h-[450px] animate-pulse bg-neutral-50" />
                    </div>
                </div>
            </main>
        );
    }

    // Success state
    if (success) {
        return (
            <main className="min-h-screen bg-white">
                <CheckoutHeader />

                <CheckoutSuccess
                    orderNumber={orderNumber}
                    customerName={form.firstName}
                />
            </main>
        );
    }

    // Empty cart state
    if (items.length === 0) {
        return (
            <main className="min-h-screen bg-white">
                <CheckoutHeader />

                <section className="flex min-h-[60vh] flex-col items-center justify-center px-5 text-center">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.3em] text-neutral-400">
                        Nothing to checkout
                    </span>

                    <h1 className="mt-5 text-4xl font-medium tracking-tight">
                        Your bag is empty.
                    </h1>

                    <p className="mt-4 text-sm text-neutral-500">
                        Add something special to your bag before continuing.
                    </p>

                    <Link
                        href="/shop"
                        className="mt-8 flex h-13 items-center gap-4 bg-black px-7 text-[9px] font-semibold uppercase tracking-widest text-white transition-colors hover:bg-neutral-800"
                    >
                        Explore collection
                        <ArrowRight size={14} />
                    </Link>
                </section>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-white text-black">
            <CheckoutHeader />

            <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-16">
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[minmax(0,1fr)_410px] lg:gap-16">

                    {/* Left Side */}
                    <div className="min-w-0">
                        <CheckoutProgress currentStep={step} />

                        <AnimatePresence mode="wait">
                            <motion.div
                                key={step}
                                initial={{ opacity: 0, x: 15 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -15 }}
                                transition={{ duration: 0.3 }}
                            >
                                <form
                                    id="checkout-form"
                                    onSubmit={handleSubmit}
                                    className="space-y-12"
                                >
                                    {step === 1 && (
                                        <CheckoutContact
                                            data={form}
                                            onChange={updateField}
                                        />
                                    )}

                                    {step === 2 && (
                                        <CheckoutShipping
                                            value={form.delivery}
                                            onChange={(value) =>
                                                updateField("delivery", value)
                                            }
                                        />
                                    )}

                                    {step === 3 && (
                                        <CheckoutPayment
                                            value={form.payment}
                                            onChange={(value) =>
                                                updateField("payment", value)
                                            }
                                        />
                                    )}
                                </form>
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation */}
                        <div className="mt-12 flex flex-wrap items-center justify-between gap-5 border-t border-neutral-200 pt-7">
                            {step > 1 ? (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setStep((previous) => previous - 1)
                                    }
                                    className="group flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-black"
                                >
                                    <ArrowLeft
                                        size={14}
                                        className="transition-transform group-hover:-translate-x-1"
                                    />
                                    Back
                                </button>
                            ) : (
                                <Link
                                    href="/cart"
                                    className="group flex items-center gap-3 text-[9px] font-semibold uppercase tracking-[0.16em] text-neutral-500 transition-colors hover:text-black"
                                >
                                    <ArrowLeft size={14} />
                                    Return to bag
                                </Link>
                            )}

                            <button
                                type="submit"
                                form="checkout-form"
                                className="group flex h-14 items-center gap-5 bg-black px-7 text-[9px] font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:bg-neutral-800 sm:px-9"
                            >
                                {step === 3
                                    ? "Complete demo checkout"
                                    : step === 1
                                        ? "Continue to delivery"
                                        : "Continue to payment"}

                                <ArrowRight
                                    size={15}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </button>
                        </div>

                        <div className="mt-8 flex items-center gap-3 text-[9px] leading-5 text-neutral-400">
                            <ShieldCheck size={16} className="shrink-0" />
                            Your information is handled securely.
                        </div>
                    </div>

                    {/* Right Side */}
                    <CheckoutOrderSummary
                        items={items}
                        subtotal={subtotal}
                        shipping={shipping}
                        total={total}
                    />
                </div>
            </div>

            {/* Footer */}
            <footer className="border-t border-neutral-200">
                <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-5 py-7 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
                    <span className="text-[9px] font-semibold uppercase tracking-[0.25em]">
                        NOIR STUDIO
                    </span>

                    <span className="text-[9px] text-neutral-400">
                        Beyond the ordinary.
                    </span>

                    <span className="text-[8px] uppercase tracking-wider text-neutral-400">
                        Secure checkout preview
                    </span>
                </div>
            </footer>
        </main>
    );
}