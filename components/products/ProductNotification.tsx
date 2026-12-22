"use client";

import { useEffect } from "react";

import { AnimatePresence, motion } from "framer-motion";

import { Check, X } from "lucide-react";

interface ProductNotificationProps {
    message: string;
    onClose: () => void;
}

export default function ProductNotification({
    message,
    onClose,
}: ProductNotificationProps) {
    useEffect(() => {
        if (!message) return;

        const timeout = window.setTimeout(onClose, 2800);

        return () => window.clearTimeout(timeout);
    }, [message, onClose]);

    return (
        <AnimatePresence>
            {message && (
                <motion.div
                    initial={{
                        opacity: 0,
                        y: -20,
                        x: "-50%",
                    }}
                    animate={{
                        opacity: 1,
                        y: 0,
                        x: "-50%",
                    }}
                    exit={{
                        opacity: 0,
                        y: -15,
                        x: "-50%",
                    }}
                    transition={{ duration: 0.25 }}
                    className="fixed left-1/2 top-24 z-[150] flex w-[calc(100%-32px)] max-w-sm items-center gap-3 border border-neutral-200 bg-white px-5 py-4 shadow-xl"
                >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center bg-black text-white">
                        <Check size={14} />
                    </span>

                    <span className="flex-1 text-xs tracking-wide">
                        {message}
                    </span>

                    <button
                        onClick={onClose}
                        aria-label="Close notification"
                        className="text-neutral-400 transition-colors hover:text-black"
                    >
                        <X size={15} />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}