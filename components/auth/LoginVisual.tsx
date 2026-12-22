"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function LoginVisual() {
    const reduceMotion = useReducedMotion();

    return (
        <section className="relative h-full min-h-screen overflow-hidden bg-[#171717]">

            <motion.img
                initial={reduceMotion ? false : { scale: 1.08 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1800&q=85"
                alt="NOIR fashion editorial"
                className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/25" />

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

            {/* Top Label */}
            <div className="absolute left-12 right-12 top-12 flex items-center justify-between">
                <span className="text-[10px] font-medium tracking-[0.3em] text-white/80">
                    NOIR / COLLECTION 2026
                </span>

                <span className="text-[10px] tracking-[0.2em] text-white/70">
                    EST. 2026
                </span>
            </div>

            {/* Bottom Content */}
            <div className="absolute bottom-16 left-12 right-12">
                <motion.div
                    initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                >
                    <span className="mb-6 block text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
                        A Different Perspective
                    </span>

                    <h2 className="max-w-xl text-5xl font-medium leading-[1.12] tracking-[-0.05em] text-white xl:text-6xl">
                        Fashion is
                        <br />
                        more than
                        <br />
                        <span className="text-white/50">what you wear.</span>
                    </h2>

                    <div className="mt-10 flex items-center justify-between border-t border-white/30 pt-6">
                        <p className="max-w-xs text-xs leading-6 text-white/60">
                            Discover timeless essentials designed for those
                            who define their own identity.
                        </p>

                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white">
                            <ArrowUpRight size={18} />
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}