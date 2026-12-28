"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    Eye,
    EyeOff,
    LockKeyhole,
    Mail,
} from "lucide-react";
import Link from "next/link";

import AuthInput from "./AuthInput";

export default function LoginForm() {
    const reduceMotion = useReducedMotion();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [remember, setRemember] = useState(true);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({
        email: "",
        password: "",
    });
    const [message, setMessage] = useState("");

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setMessage("");

        const nextErrors = {
            email: "",
            password: "",
        };

        if (!email.trim()) {
            nextErrors.email = "Email address is required.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            nextErrors.email = "Please enter a valid email address.";
        }

        if (!password) {
            nextErrors.password = "Password is required.";
        }

        setErrors(nextErrors);

        if (nextErrors.email || nextErrors.password) return;

        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 900));

        setLoading(false);
        setMessage(
            "Your information is valid. Authentication API is not connected yet."
        );
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="w-full space-y-6 sm:space-y-7"
            noValidate
        >
            {/* Email */}
            <AuthInput
                name="email"
                label="Email Address"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(value) => {
                    setEmail(value);
                    setErrors((prev) => ({ ...prev, email: "" }));
                }}
                error={errors.email}
                icon={<Mail size={18} />}
                autoComplete="email"
            />

            {/* Password */}
            <div className="w-full">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <label
                        htmlFor="login-password"
                        className="text-[10px] font-semibold uppercase tracking-[0.16em] text-neutral-800 sm:text-[11px] sm:tracking-[0.18em]"
                    >
                        Password
                    </label>

                    <Link
                        href="/auth/forgot-password"
                        className="text-[10px] font-medium text-neutral-500 underline decoration-neutral-300 underline-offset-4 transition-colors duration-200 hover:text-black hover:decoration-black sm:text-[11px]"
                    >
                        Forgot password?
                    </Link>
                </div>

                <div className="relative">
                    <div className="pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 text-neutral-400 sm:left-5">
                        <LockKeyhole size={18} strokeWidth={1.8} />
                    </div>

                    <input
                        id="login-password"
                        type={showPassword ? "text" : "password"}
                        name="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => {
                            setPassword(event.target.value);
                            setErrors((prev) => ({
                                ...prev,
                                password: "",
                            }));
                        }}
                        aria-invalid={Boolean(errors.password)}
                        aria-describedby={
                            errors.password ? "password-error" : undefined
                        }
                        className={`h-13 w-full rounded-sm border bg-[#F8F8F8] pl-11 pr-12 text-[13px] text-neutral-900 outline-none transition-all duration-200 placeholder:text-neutral-400 hover:border-neutral-300 focus:bg-white focus:ring-4 sm:h-14 sm:pl-12 sm:pr-14 sm:text-sm ${
                            errors.password
                                ? "border-red-300 focus:border-red-500 focus:ring-red-50"
                                : "border-neutral-200 focus:border-neutral-800 focus:ring-neutral-100"
                        }`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                            showPassword ? "Hide password" : "Show password"
                        }
                        aria-pressed={showPassword}
                        className="absolute right-3.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-sm text-neutral-400 transition-colors duration-200 hover:bg-neutral-100 hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 sm:right-4"
                    >
                        {showPassword ? (
                            <EyeOff size={18} strokeWidth={1.8} />
                        ) : (
                            <Eye size={18} strokeWidth={1.8} />
                        )}
                    </button>
                </div>

                {errors.password && (
                    <p
                        id="password-error"
                        role="alert"
                        className="mt-2 text-[11px] font-medium text-red-600 sm:text-xs"
                    >
                        {errors.password}
                    </p>
                )}
            </div>

            {/* Remember Me */}
            <label className="group flex w-fit cursor-pointer items-center gap-3 py-1">
                <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 cursor-pointer rounded-sm border-neutral-300 accent-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 focus-visible:ring-offset-2"
                />

                <span className="text-[11px] text-neutral-600 transition-colors duration-200 group-hover:text-black sm:text-xs">
                    Keep me signed in
                </span>
            </label>

            {/* Submit */}
            <button
                type="submit"
                disabled={loading}
                className="group flex h-14 w-full items-center justify-between rounded-sm bg-black px-5 text-white shadow-sm transition-all duration-300 hover:bg-neutral-800 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-4 disabled:cursor-not-allowed disabled:opacity-60 sm:h-16 sm:px-7"
            >
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.2em]">
                    {loading ? "Signing In..." : "Sign In"}
                </span>

                <motion.span
                    animate={
                        reduceMotion || loading
                            ? undefined
                            : { x: [0, 4, 0] }
                    }
                    transition={
                        reduceMotion || loading
                            ? undefined
                            : {
                                  duration: 1.5,
                                  repeat: Infinity,
                                  ease: "easeInOut",
                              }
                    }
                    className="flex items-center justify-center"
                >
                    {loading ? (
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    ) : (
                        <ArrowRight
                            size={19}
                            strokeWidth={1.8}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    )}
                </motion.span>
            </button>

            {/* Message */}
            <AnimatePresence mode="wait">
                {message && (
                    <motion.div
                        initial={
                            reduceMotion ? false : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        role="status"
                        className="rounded-sm border border-emerald-200 bg-emerald-50 px-4 py-3 text-[11px] leading-6 text-emerald-800 sm:text-xs"
                    >
                        {message}
                    </motion.div>
                )}
            </AnimatePresence>
        </form>
    );
}