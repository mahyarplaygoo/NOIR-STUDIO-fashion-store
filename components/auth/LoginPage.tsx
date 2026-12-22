"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import LoginForm from "./LoginForm";
import LoginVisual from "./LoginVisual";

export default function LoginPage() {
    const reduceMotion = useReducedMotion();

    return (
        <main className="min-h-screen bg-white text-black">
            <div className="grid min-h-screen lg:grid-cols-2">

                {/* Login Section */}
                <section className="relative flex min-h-screen flex-col px-6 py-8 sm:px-12 lg:px-16 xl:px-24">

                    {/* Header */}
                    <header className="flex items-center justify-between">
                        <Link
                            href="/"
                            className="text-2xl font-black tracking-[0.25em]"
                        >
                            NOIR<span className="text-neutral-400">.</span>
                        </Link>

                        <Link
                            href="/shop"
                            className="group flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.15em] text-neutral-500 transition hover:text-black"
                        >
                            Continue Shopping
                            <ArrowRight
                                size={14}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </header>

                    {/* Form */}
                    <div className="flex flex-1 items-center justify-center py-16">
                        <motion.div
                            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.65, ease: "easeOut" }}
                            className="w-full max-w-[430px]"
                        >
                            <div className="mb-10">
                                <div className="mb-5 flex items-center gap-3">
                                    <span className="h-px w-8 bg-black" />
                                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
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

                                <p className="mt-5 max-w-sm text-sm leading-7 text-neutral-500">
                                    Sign in to your NOIR account and continue
                                    exploring a world beyond the ordinary.
                                </p>
                            </div>

                            <LoginForm />

                            <div className="mt-10 border-t border-neutral-200 pt-7">
                                <p className="text-center text-xs text-neutral-500">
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
                    <footer className="flex items-center justify-between border-t border-neutral-100 pt-5">
                        <span className="text-[9px] font-medium tracking-[0.2em] text-neutral-400">
                            © 2026 NOIR STUDIO
                        </span>

                        <span className="text-[9px] tracking-[0.15em] text-neutral-400">
                            BEYOND THE ORDINARY.
                        </span>
                    </footer>
                </section>

                {/* Visual Section */}
                <div className="hidden lg:block">
                    <LoginVisual />
                </div>
            </div>

            {/* Mobile Brand */}
            <div className="pointer-events-none fixed bottom-7 right-7 hidden text-[9px] font-semibold tracking-[0.2em] text-neutral-300 max-lg:block">
                NOIR STUDIO
            </div>
        </main>
    );
}