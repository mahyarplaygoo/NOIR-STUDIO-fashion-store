"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import RegisterVisual from "./RegisterVisual";
import RegisterForm from "./RegisterForm";

export default function RegisterPage() {
    const shouldReduceMotion = useReducedMotion();

    return (
        <main className="min-h-screen bg-white text-black">

            <div className="grid min-h-screen grid-cols-1 lg:grid-cols-2">

                {/* Form Side */}
                <section className="relative flex min-h-screen flex-col px-5 py-6 sm:px-10 sm:py-8 lg:px-12 xl:px-20">

                    {/* Header */}
                    <motion.header
                        initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center justify-between"
                    >
                        <Link
                            href="/"
                            className="text-2xl font-black tracking-[-0.09em]"
                        >
                            NOIR<span className="text-neutral-400">.</span>
                        </Link>

                        <Link
                            href="/shop"
                            className="group flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.18em] text-neutral-500 transition-colors hover:text-black"
                        >
                            Back to shop

                            <ArrowUpRight
                                size={14}
                                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </Link>
                    </motion.header>

                    {/* Form Content */}
                    <div className="flex flex-1 items-center justify-center py-12 sm:py-16">

                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                                duration: 0.7,
                                delay: shouldReduceMotion ? 0 : 0.15,
                            }}
                            className="w-full max-w-[430px]"
                        >
                            <div className="mb-10">

                                <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-neutral-500">
                                    NOIR MEMBERSHIP
                                </span>

                                <h1 className="mt-5 text-4xl font-medium tracking-[-0.055em] sm:text-5xl">
                                    Create your
                                    <br />
                                    <span className="font-serif italic">
                                        account.
                                    </span>
                                </h1>

                                <p className="mt-5 max-w-sm text-xs leading-6 text-neutral-600">
                                    Join NOIR and discover a more personal
                                    approach to contemporary fashion.
                                </p>

                            </div>

                            <RegisterForm />

                            <div className="mt-8 border-t border-neutral-200 pt-7">

                                <p className="text-center text-[11px] text-neutral-600">
                                    Already have an account?

                                    <Link
                                        href="/auth/login"
                                        className="ml-2 font-semibold text-black underline underline-offset-4 transition-colors hover:text-neutral-500"
                                    >
                                        Sign in
                                    </Link>
                                </p>

                            </div>
                        </motion.div>
                    </div>

                    {/* Footer */}
                    <footer className="flex items-center justify-between gap-3 border-t border-neutral-100 pt-5">

                        <span className="text-[8px] uppercase tracking-[0.2em] text-neutral-500">
                            © 2026 NOIR STUDIO
                        </span>

                        <span className="text-[8px] uppercase tracking-[0.2em] text-neutral-500">
                            Beyond the ordinary.
                        </span>

                    </footer>

                </section>

                {/* Visual Side - Desktop */}
                <div className="relative hidden min-h-screen lg:block">
                    <RegisterVisual />
                </div>

                {/* Visual Side - Mobile & Tablet */}
                <div className="relative block min-h-[650px] sm:min-h-[750px] lg:hidden">
                    <RegisterVisual />
                </div>

            </div>

        </main>
    );
}