"use client";

import { motion } from "framer-motion";

export default function CartEditorialFooter() {
    return (
        <motion.section
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="border-t border-neutral-200 bg-white"
        >
            <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
                <span className="text-[9px] font-semibold uppercase tracking-[0.3em]">
                    NOIR STUDIO
                </span>

                <span className="font-serif text-sm italic text-neutral-400">
                    Beyond the ordinary.
                </span>

                <span className="text-[8px] uppercase tracking-[0.18em] text-neutral-400">
                    Designed to be timeless — 2026
                </span>
            </div>
        </motion.section>
    );
}