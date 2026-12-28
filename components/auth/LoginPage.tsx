"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import LoginForm from "./LoginForm";
import RegisterVisual from "./RegisterVisual";

export default function LoginPage() {
    const reduceMotion = useReducedMotion();

    return (
        <main className="min-h-screen bg-white text-black">
            <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">

                {/* Login Section */}
                <section className="relative flex min-h-screen flex-col px-5 py-6 sm:px-10 sm:py-8 lg:px-12 xl:px-20">

                    {/* Header */}
                    <header className="flex items-center justify-between gap-4">
                        <Link
                            href="/"
                            className="shrink-0 text-2xl font-black tracking-[0.25em]"
                        >
                            NOIR<span className="text-neutral-400">.</span>
                        </Link>

                        <Link
                            href="/shop"
                            className="group flex items-center gap-2 text-right text-[9px] font-semibold uppercase tracking-[0.15em] text-neutral-500 transition hover:text-black sm:text-[10px]"
                        >
                            Continue Shopping
                            <ArrowRight
                                size={14}
                                className="shrink-0 transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </header>

                    {/* Form */}
                    <div className="flex flex-1 items-center justify-center py-12 sm:py-16 lg:py-10">
                        <motion.div
                            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: reduceMotion ? 0 : 0.65,
                                ease: "easeOut",
                            }}
                            className="w-full max-w-[430px]"
                        >
                            <div className="mb-8 sm:mb-10">
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-8 bg-black" />

                                    <span className="text-[9px] font-semibold uppercase tracking-[0.25em] text-neutral-500 sm:text-[10px]">
                                        Welcome Back
                                    </span>
                                </div>

                                <h1 className="text-4xl font-semibold tracking-[-0.06em] sm:text-5xl">
                                    Good to see
                                    <br />
                                    <span className="text-neutral-400">
                                        you again.
                                    </span>
                                </h1>

                                <p className="mt-5 max-w-sm text-xs leading-7 text-neutral-500 sm:text-sm">
                                    Sign in to your NOIR account and continue
                                    exploring a world beyond the ordinary.
                                </p>
                            </div>

                            <LoginForm />

                            <div className="mt-8 border-t border-neutral-200 pt-6 sm:mt-10 sm:pt-7">
                                <p className="text-center text-[11px] text-neutral-500 sm:text-xs">
                                    Don't have an account?
                                    <Link
                                        href="/auth/register"
                                        className="ml-2 font-semibold text-black underline underline-offset-4 transition hover:text-neutral-500"
                                    >
                                        Create account
                                    </Link>
                                </p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Footer */}
                    <footer className="flex items-center justify-between gap-3 border-t border-neutral-100 pt-5">
                        <span className="text-[8px] font-medium tracking-[0.2em] text-neutral-400 sm:text-[9px]">
                            © 2026 NOIR STUDIO
                        </span>

                        <span className="text-right text-[8px] tracking-[0.15em] text-neutral-400 sm:text-[9px]">
                            BEYOND THE ORDINARY.
                        </span>
                    </footer>
                </section>

                {/* Visual Section - Desktop */}
                <div className="relative hidden min-h-screen lg:block">
                    <RegisterVisual />
                </div>

                {/* Visual Section - Mobile & Tablet */}
                <div className="relative block min-h-[650px] sm:min-h-[750px] lg:hidden">
                    <RegisterVisual />
                </div>
            </div>
        </main>
    );
}