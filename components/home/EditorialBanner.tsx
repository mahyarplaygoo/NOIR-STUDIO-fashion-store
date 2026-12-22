"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function EditorialBanner() {
    return (
        <section className="bg-white px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
            <div className="mx-auto max-w-[1600px]">
                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                        duration: 0.9,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative min-h-[520px] overflow-hidden bg-[#222] sm:min-h-[600px] lg:min-h-[690px]"
                >
                    {/* Background Image */}
                    <Image
                        src="/images/banner/banner10.webp"
                        alt="NOIR luxury fashion editorial"
                        fill
                        sizes="100vw"
                        className="object-cover object-center transition-transform duration-[1500ms] ease-out group-hover:scale-[1.035]"
                    />

                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/35 transition-colors duration-700 group-hover:bg-black/45" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
                        <motion.span
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="text-[9px] font-medium uppercase tracking-[0.35em] text-white/75 sm:text-[10px]"
                        >
                            A Different Perspective
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                            className="mt-7 max-w-[1000px] text-[clamp(3.2rem,9vw,8.5rem)] font-medium leading-[0.9] tracking-[-0.08em]"
                        >
                            BEYOND
                            <br />
                            THE{" "}
                            <span className="font-light italic">
                                ORDINARY.
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.45 }}
                            className="mt-7 max-w-[390px] text-[11px] leading-6 text-white/70 sm:text-xs"
                        >
                            Fashion is more than what you wear.
                            It is an expression of who you are.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.55 }}
                        >
                            <Link
                                href="/shop"
                                className="group/button mt-9 flex h-13 items-center gap-8 border border-white/60 px-7 text-[9px] font-semibold uppercase tracking-[0.18em] text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-black"
                            >
                                Discover NOIR

                                <ArrowUpRight
                                    size={15}
                                    className="transition-transform duration-300 group-hover/button:-translate-y-1 group-hover/button:translate-x-1"
                                />
                            </Link>
                        </motion.div>
                    </div>

                    {/* Bottom Label */}
                    <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between border-t border-white/25 pt-4 sm:bottom-8 sm:left-8 sm:right-8">
                        <span className="text-[8px] uppercase tracking-[0.22em] text-white/60 sm:text-[9px]">
                            NOIR — EST. 2026
                        </span>

                        <span className="text-[8px] uppercase tracking-[0.22em] text-white/60 sm:text-[9px]">
                            Timeless By Design
                        </span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}