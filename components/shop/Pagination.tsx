"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}

export default function Pagination({
    currentPage,
    totalPages,
    onPageChange,
}: PaginationProps) {
    if (totalPages <= 1) return null;

    const getPages = () => {
        const pages: number[] = [];

        for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
        }

        return pages;
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center py-16"
        >
            <div className="mb-7 flex items-center gap-2">
                <span className="text-[9px] uppercase tracking-[0.2em] text-neutral-400">
                    Page
                </span>

                <span className="text-[11px] font-medium text-black">
                    {String(currentPage).padStart(2, "0")}
                </span>

                <span className="text-[9px] text-neutral-300">/</span>

                <span className="text-[11px] text-neutral-400">
                    {String(totalPages).padStart(2, "0")}
                </span>
            </div>

            <div className="flex items-center gap-2">
                <button
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous page"
                    className="flex h-11 w-11 items-center justify-center border border-black/10 transition-all duration-300 hover:border-black hover:bg-black hover:text-white disabled:pointer-events-none disabled:opacity-25"
                >
                    <ArrowLeft size={16} strokeWidth={1.5} />
                </button>

                {getPages().map((page) => (
                    <button
                        key={page}
                        onClick={() => onPageChange(page)}
                        aria-label={`Go to page ${page}`}
                        aria-current={
                            currentPage === page ? "page" : undefined
                        }
                        className={`relative flex h-11 w-11 items-center justify-center text-[11px] transition-colors duration-300 ${
                            currentPage === page
                                ? "bg-black text-white"
                                : "border border-black/10 text-black hover:border-black"
                        }`}
                    >
                        {String(page).padStart(2, "0")}
                    </button>
                ))}

                <button
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next page"
                    className="flex h-11 w-11 items-center justify-center border border-black/10 transition-all duration-300 hover:border-black hover:bg-black hover:text-white disabled:pointer-events-none disabled:opacity-25"
                >
                    <ArrowRight size={16} strokeWidth={1.5} />
                </button>
            </div>

            <div className="mt-7 h-px w-20 overflow-hidden bg-black/10">
                <motion.div
                    className="h-full bg-black"
                    animate={{
                        width: `${(currentPage / totalPages) * 100}%`,
                    }}
                    transition={{ duration: 0.4 }}
                />
            </div>
        </motion.div>
    );
}