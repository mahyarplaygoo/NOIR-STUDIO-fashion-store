"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    Check,
    Mail,
    RotateCcw,
} from "lucide-react";

import AuthInput from "./AuthInput";

export default function ForgotPasswordForm() {
    const reduceMotion = useReducedMotion();

    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setError("");

        if (!email.trim()) {
            setError("Email address is required.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        setLoading(true);

        // Demo only: replace with your password recovery API.
        await new Promise((resolve) => setTimeout(resolve, 1200));

        setLoading(false);
        setSubmitted(true);
    };

    const resetForm = () => {
        setSubmitted(false);
        setError("");
    };

    return (
        <AnimatePresence mode="wait">
            {!submitted ? (
                <motion.form
                    key="recovery-form"
                    initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3 }}
                    onSubmit={handleSubmit}
                    className="space-y-7"
                    noValidate
                >
                    <AuthInput
                        name="email"
                        label="Email Address"
                        type="email"
                        placeholder="name@example.com"
                        value={email}
                        onChange={(value) => {
                            setEmail(value);
                            setError("");
                        }}
                        error={error}
                        icon={<Mail size={18} />}
                        autoComplete="email"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="group flex h-16 w-full items-center justify-between bg-black px-7 text-white transition-all duration-300 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                            {loading
                                ? "Sending Request..."
                                : "Reset Password"}
                        </span>

                        <motion.span
                            animate={
                                reduceMotion
                                    ? undefined
                                    : { x: loading ? 0 : [0, 4, 0] }
                            }
                            transition={
                                reduceMotion
                                    ? undefined
                                    : {
                                          duration: 1.5,
                                          repeat: loading ? 0 : Infinity,
                                          ease: "easeInOut",
                                      }
                            }
                        >
                            <ArrowRight size={19} />
                        </motion.span>
                    </button>

                    <p className="text-center text-[10px] leading-6 text-neutral-400">
                        We'll send you instructions to reset your
                        password securely.
                    </p>
                </motion.form>
            ) : (
                <motion.div
                    key="recovery-success"
                    initial={reduceMotion ? false : { opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="border border-neutral-200 bg-[#FAFAFA] p-7 sm:p-8"
                >
                    {/* Success Icon */}
                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-full bg-black text-white">
                        <Check size={23} strokeWidth={2} />
                    </div>

                    <span className="mb-3 block text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-400">
                        Request Submitted
                    </span>

                    <h2 className="text-2xl font-semibold tracking-[-0.04em]">
                        Check your inbox.
                    </h2>

                    <p className="mt-4 text-sm leading-7 text-neutral-500">
                        If an account exists for{" "}
                        <span className="font-semibold text-black">
                            {email}
                        </span>
                        , you'll receive instructions to reset your
                        password.
                    </p>

                    <button
                        type="button"
                        onClick={resetForm}
                        className="mt-8 flex h-14 w-full items-center justify-center gap-3 border border-black text-[10px] font-semibold uppercase tracking-[0.18em] transition hover:bg-black hover:text-white"
                    >
                        <RotateCcw size={15} />
                        Try Another Email
                    </button>

                    <p className="mt-6 text-center text-[10px] leading-6 text-neutral-400">
                        Didn't receive an email? Check your spam folder
                        or try again later.
                    </p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}