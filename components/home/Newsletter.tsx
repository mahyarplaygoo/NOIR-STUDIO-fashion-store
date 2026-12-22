"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Mail } from "lucide-react";

export default function Newsletter() {
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return;
        }

        setSubmitted(true);
        setEmail("");
    };

    return (
        <section className="bg-[#F5F5F5] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="mx-auto max-w-[1100px] text-center"
            >
                <div className="mx-auto mb-7 flex h-12 w-12 items-center justify-center text-black rounded-full border border-black/55">
                    <Mail size={19} />
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-black/45">
                    Stay in the know
                </span>

                <h2 className="mt-5 text-4xl font-semibold tracking-[-0.06em] sm:text-6xl lg:text-7xl text-black">
                    A little more
                    <br />
                    <span className="text-black/30">NOIR in your inbox.</span>
                </h2>

                <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-black/55">
                    Be the first to discover new collections, exclusive releases,
                    and stories behind the NOIR universe.
                </p>

                <form
                    onSubmit={handleSubmit}
                    className="mx-auto mt-12 flex max-w-[560px] flex-col gap-3 sm:flex-row"
                >
                    <div className="flex h-14 flex-1 items-center border-b border-black/25 focus-within:border-black">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => {
                                setEmail(e.target.value);
                                setSubmitted(false);
                            }}
                            placeholder="Enter your email address"
                            required
                            className="h-full w-full bg-transparent px-2 text-sm outline-none text-black placeholder:text-black"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={submitted}
                        className="group flex h-14 items-center justify-center gap-4 bg-black px-8 text-[10px] font-semibold uppercase tracking-[0.2em] text-white transition-colors hover:bg-black/80"
                    >
                        {submitted ? (
                            <>
                                Subscribed
                                <Check size={16} />
                            </>
                        ) : (
                            <>
                                Subscribe
                                <ArrowRight
                                    size={16}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </>
                        )}
                    </button>
                </form>

                <p className="mt-5 text-[10px] text-black/35">
                    Unsubscribe anytime. Your inbox deserves better.
                </p>
            </motion.div>
        </section>
    );
}