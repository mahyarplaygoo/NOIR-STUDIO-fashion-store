"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
    Truck,
    Sparkles,
    Gift,
    Globe2,
    Star,
    Heart,
    Zap,
    ShieldCheck,
    PackageCheck,
    Gem,
} from "lucide-react";

const announcements = [
    { text: "Complimentary shipping on orders over $150", icon: Truck },
    { text: "Discover the new NOIR collection", icon: Sparkles },
    { text: "Exclusive pieces for everyday elegance", icon: Gem },
    { text: "Worldwide delivery available", icon: Globe2 },
    { text: "Designed to last. Made to inspire.", icon: ShieldCheck },
    { text: "Your style, your statement", icon: Star },
    { text: "A little luxury in every detail", icon: Heart },
    { text: "Limited pieces. Timeless design.", icon: Zap },
    { text: "Every order carefully packaged", icon: PackageCheck },
    { text: "Something special is waiting for you", icon: Gift },
];

export default function AnnouncementBar() {
    const shouldReduceMotion = useReducedMotion();

    const items = [...announcements, ...announcements];

    return (
        <div className="relative flex h-9 w-full items-center overflow-hidden bg-black text-white">
            <motion.div
                className="flex w-max shrink-0 items-center"
                animate={
                    shouldReduceMotion
                        ? { x: 0 }
                        : { x: ["-50%", "0%"] }
                }
                transition={{
                    duration: 45,
                    ease: "linear",
                    repeat: Infinity,
                }}
            >
                {items.map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={`${item.text}-${index}`}
                            className="flex shrink-0 items-center gap-3 px-5 sm:px-7"
                        >
                            <Icon
                                size={12}
                                strokeWidth={1.6}
                                className="text-white/70"
                            />

                            <span className="whitespace-nowrap text-[9px] font-medium uppercase tracking-[0.18em] sm:text-[10px] sm:tracking-[0.22em]">
                                {item.text}
                            </span>

                            <span className="ml-2 h-1 w-1 shrink-0 rounded-full bg-white/50" />
                        </div>
                    );
                })}
            </motion.div>

            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-black to-transparent" />

            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-black to-transparent" />
        </div>
    );
}