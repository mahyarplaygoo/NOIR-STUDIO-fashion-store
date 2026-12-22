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
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            nextErrors.email = "Please enter a valid email address.";
        }

        if (!password) {
            nextErrors.password = "Password is required.";
        }

        setErrors(nextErrors);

        if (nextErrors.email || nextErrors.password) return;

        setLoading(true);

        // Demo only: replace this with your authentication API.
        await new Promise((resolve) => setTimeout(resolve, 900));

        setLoading(false);
        setMessage(
            "Your information is valid. Authentication API is not connected yet."
        );
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-7" noValidate>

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
            <div>
                <div className="mb-2 flex items-center justify-between">
                    <label className="text-[11px] font-semibold uppercase tracking-[0.15em]">
                        Password
                    </label>

                    <Link
                        href="/auth/forgot-password"
                        className="text-[10px] font-medium text-neutral-500 underline underline-offset-4 transition hover:text-black"
                    >
                        Forgot password?
                    </Link>
                </div>

                <div className="relative">
                    <div className="pointer-events-none absolute left-5 top-1/2 z-10 -translate-y-1/2 text-neutral-400">
                        <LockKeyhole size={18} />
                    </div>

                    <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        autoComplete="current-password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(event) => {
                            setPassword(event.target.value);
                            setErrors((prev) => ({ ...prev, password: "" }));
                        }}
                        className={`h-14 w-full border bg-[#FAFAFA] pl-12 pr-14 text-sm outline-none transition-all placeholder:text-neutral-400 focus:bg-white focus:ring-1 ${
                            errors.password
                                ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                                : "border-neutral-200 focus:border-black focus:ring-black/10"
                        }`}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400 transition hover:text-black"
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                </div>

                {errors.password && (
                    <p className="mt-2 text-xs text-red-500">
                        {errors.password}
                    </p>
                )}
            </div>

            {/* Remember Me */}
            <label className="group flex cursor-pointer items-center gap-3">
                <input
                    type="checkbox"
                    checked={remember}
                    onChange={(event) => setRemember(event.target.checked)}
                    className="h-4 w-4 cursor-pointer accent-black"
                />

                <span className="text-xs text-neutral-500 transition group-hover:text-black">
                    Keep me signed in
                </span>
            </label>

            {/* Submit */}
            <button
                type="submit"
                disabled={loading}
                className="group flex h-16 w-full items-center justify-between bg-black px-7 text-white transition-all duration-300 hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    {loading ? "Signing In..." : "Sign In"}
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

            {/* Message */}
            <AnimatePresence mode="wait">
                {message && (
                    <motion.div
                        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        className="border border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-6 text-amber-800"
                    >
                        {message}
                    </motion.div>
                )}
            </AnimatePresence>
        </form>
    );
}