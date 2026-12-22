"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    LockKeyhole,
} from "lucide-react";

import ForgotPasswordForm from "./ForgotPasswordForm";

export default function ForgotPasswordPage() {
    const reduceMotion = useReducedMotion();

    return (
        <main className="min-h-screen bg-white text-black">
            <div className="grid min-h-screen lg:grid-cols-2">

                {/* Main Content */}
                <section className="flex min-h-screen flex-col px-6 py-8 sm:px-12 lg:px-16 xl:px-24">

                    {/* Header */}
                    <header className="flex items-center justify-between">
                        <Link
                            href="/"
                            className="text-2xl font-black tracking-[0.25em]"
                        >
                            NOIR<span className="text-neutral-400">.</span>
                        </Link>

                        <Link
                            href="/auth/login"
                            className="group flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500 transition hover:text-black"
                        >
                            <ArrowLeft
                                size={14}
                                className="transition-transform group-hover:-translate-x-1"
                            />
                            Back to Login
                        </Link>
                    </header>

                    {/* Content */}
                    <div className="flex flex-1 items-center justify-center py-16">
                        <motion.div
                            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.65,
                                ease: "easeOut",
                            }}
                            className="w-full max-w-[430px]"
                        >
                            {/* Icon */}
                            <div className="mb-9 flex h-16 w-16 items-center justify-center border border-neutral-200 bg-[#FAFAFA]">
                                <LockKeyhole
                                    size={25}
                                    strokeWidth={1.4}
                                />
                            </div>

                            {/* Heading */}
                            <div className="mb-10">
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-8 bg-black" />

                                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
                                        Account Recovery
                                    </span>
                                </div>

                                <h1 className="text-4xl font-semibold leading-[1.15] tracking-[-0.06em] sm:text-5xl">
                                    Forgot your
                                    <br />
                                    <span className="text-neutral-400">
                                        password?
                                    </span>
                                </h1>

                                <p className="mt-6 max-w-sm text-sm leading-7 text-neutral-500">
                                    Don't worry. It happens to everyone.
                                    Enter the email address associated with
                                    your account and we'll help you reset
                                    your password.
                                </p>
                            </div>

                            <ForgotPasswordForm />

                            {/* Back to Login */}
                            <div className="mt-10 border-t border-neutral-200 pt-7">
                                <Link
                                    href="/auth/login"
                                    className="group flex items-center justify-center gap-2 text-xs font-semibold transition hover:text-neutral-500"
                                >
                                    <ArrowLeft
                                        size={14}
                                        className="transition-transform group-hover:-translate-x-1"
                                    />
                                    Back to Sign In
                                </Link>
                            </div>
                        </motion.div>
                    </div>

                    {/* Footer */}
                    <footer className="flex items-center justify-between border-t border-neutral-100 pt-5">
                        <span className="text-[9px] font-medium tracking-[0.2em] text-neutral-400">
                            © 2026 NOIR STUDIO
                        </span>

                        <span className="text-[9px] tracking-[0.15em] text-neutral-400">
                            BEYOND THE ORDINARY.
                        </span>
                    </footer>
                </section>

                {/* Visual */}
                <section className="relative hidden min-h-screen overflow-hidden bg-[#171717] lg:block">

                    <motion.img
                        initial={reduceMotion ? false : { scale: 1.08 }}
                        animate={{ scale: 1 }}
                        transition={{
                            duration: 1.5,
                            ease: "easeOut",
                        }}
                        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1800&q=85"
                        alt="NOIR fashion collection"
                        className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-black/30" />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

                    {/* Top */}
                    <div className="absolute left-12 right-12 top-12 flex items-center justify-between">
                        <span className="text-[10px] font-medium tracking-[0.3em] text-white/80">
                            NOIR / STUDIO
                        </span>

                        <span className="text-[10px] tracking-[0.2em] text-white/70">
                            COLLECTION 2026
                        </span>
                    </div>

                    {/* Bottom */}
                    <div className="absolute bottom-16 left-12 right-12">
                        <motion.div
                            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                delay: 0.3,
                                duration: 0.8,
                            }}
                        >
                            <span className="mb-6 block text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
                                Your Style. Your Identity.
                            </span>

                            <h2 className="max-w-xl text-5xl font-medium leading-[1.12] tracking-[-0.05em] text-white xl:text-6xl">
                                Find your
                                <br />
                                way back
                                <br />
                                <span className="text-white/50">
                                    to yourself.
                                </span>
                            </h2>

                            <div className="mt-10 flex items-center justify-between border-t border-white/30 pt-6">
                                <p className="max-w-xs text-xs leading-6 text-white/60">
                                    Timeless essentials. Exceptional
                                    experiences. A world beyond the ordinary.
                                </p>

                                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white">
                                    <ArrowRight size={18} />
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </div>
        </main>
    );
}