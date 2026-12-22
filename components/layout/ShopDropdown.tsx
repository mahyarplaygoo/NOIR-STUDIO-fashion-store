"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ChevronDown,
    ArrowUpRight,
    ArrowRight,
    Shirt,
    Watch,
    ShoppingBag,
    Sparkles,
    MoveUpRight,
} from "lucide-react";

const categories = [
    {
        title: "Clothing",
        subtitle: "Essential pieces",
        description: "Everyday essentials, elevated.",
        href: "/shop?category=clothing",
        icon: Shirt,
        number: "01",
    },
    {
        title: "Outerwear",
        subtitle: "Beyond the layers",
        description: "Layers made timeless.",
        href: "/shop?category=outerwear",
        icon: ShoppingBag,
        number: "02",
    },
    {
        title: "Accessories",
        subtitle: "The finishing touch",
        description: "Details that define your style.",
        href: "/shop?category=accessories",
        icon: Watch,
        number: "03",
    },
];

const quickLinks = [
    {
        title: "All Products",
        href: "/shop",
    },
    {
        title: "New Arrivals",
        href: "/shop?sort=newest",
    },
    {
        title: "Best Sellers",
        href: "/shop?sort=popular",
    },
    {
        title: "Sale",
        href: "/shop?sale=true",
    },
];

const menuVariants = {
    hidden: {
        opacity: 0,
        y: 14,
        scale: 0.985,
        filter: "blur(5px)",
    },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: {
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1] as const,
            staggerChildren: 0.055,
        },
    },
    exit: {
        opacity: 0,
        y: 8,
        scale: 0.99,
        filter: "blur(3px)",
        transition: {
            duration: 0.2,
            ease: "easeInOut" as const,
        },
    },
};

const itemVariants = {
    hidden: {
        opacity: 0,
        y: 12,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.35,
            ease: [0.22, 1, 0.36, 1] as const,
        },
    },
};

export default function ShopDropdown() {
    const [open, setOpen] = useState(false);
    const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    const reduceMotion = useReducedMotion();

    const clearCloseTimeout = () => {
        if (closeTimeout.current) {
            clearTimeout(closeTimeout.current);
            closeTimeout.current = null;
        }
    };

    const handleMouseEnter = () => {
        clearCloseTimeout();
        setOpen(true);
    };

    const handleMouseLeave = () => {
        clearCloseTimeout();

        closeTimeout.current = setTimeout(() => {
            setOpen(false);
        }, 220);
    };

    const handleClose = () => {
        clearCloseTimeout();
        setOpen(false);
    };

    useEffect(() => {
        return () => {
            clearCloseTimeout();
        };
    }, []);

    useEffect(() => {
        if (!open) return;

        const handleClickOutside = (event: MouseEvent) => {
            if (
                containerRef.current &&
                !containerRef.current.contains(event.target as Node)
            ) {
                handleClose();
            }
        };

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                handleClose();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, [open]);

    return (
        <div
            ref={containerRef}
            className="relative"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
        >
            {/* Trigger */}
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-haspopup="true"
                className={`group relative flex h-10 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                    open ? "text-black" : "text-black/60 hover:text-black"
                }`}
            >
                Shop

                <ChevronDown
                    size={13}
                    strokeWidth={1.6}
                    className={`transition-transform duration-300 ${
                        open ? "rotate-180" : ""
                    }`}
                />

                <span
                    className={`absolute bottom-0 left-0 h-px bg-black transition-all duration-300 ${
                        open ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                />
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="fixed inset-0 top-[110px] z-40 hidden bg-black/[0.025] backdrop-blur-[2px] lg:block"
                            onMouseEnter={handleClose}
                        />

                        {/* Mega Menu */}
                        <motion.div
                            variants={reduceMotion ? undefined : menuVariants}
                            initial={reduceMotion ? false : "hidden"}
                            animate="visible"
                            exit={reduceMotion ? undefined : "exit"}
                            className="absolute left-1/2 top-[calc(100%+22px)] z-50 hidden w-[760px] -translate-x-1/2 border border-black/[0.07] bg-white shadow-[0_30px_100px_rgba(0,0,0,0.13)] lg:block"
                        >
                            {/* Top Header */}
                            <div className="flex items-center justify-between border-b border-black/[0.07] px-9 py-6">
                                <div>
                                    <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-black/35">
                                        THE NOIR EXPERIENCE
                                    </p>

                                    <h3 className="mt-2 text-[17px] font-semibold tracking-[-0.04em]">
                                        Find your style.
                                    </h3>
                                </div>

                                <Link
                                    href="/shop"
                                    onClick={handleClose}
                                    className="group flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.15em] text-black/60 transition-colors hover:text-black"
                                >
                                    Explore Everything

                                    <ArrowUpRight
                                        size={14}
                                        className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                                    />
                                </Link>
                            </div>

                            {/* Main Content */}
                            <div className="grid grid-cols-[1fr_260px]">

                                {/* Categories */}
                                <div className="p-9">

                                    <div className="mb-7 flex items-center justify-between">
                                        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-black/35">
                                            Shop by Category
                                        </span>

                                        <span className="text-[9px] tracking-wider text-black/30">
                                            03 CATEGORIES
                                        </span>
                                    </div>

                                    <div className="space-y-2">
                                        {categories.map((category, index) => {
                                            const Icon = category.icon;

                                            return (
                                                <motion.div
                                                    key={category.title}
                                                    variants={
                                                        reduceMotion
                                                            ? undefined
                                                            : itemVariants
                                                    }
                                                >
                                                    <Link
                                                        href={category.href}
                                                        onClick={handleClose}
                                                        className="group relative flex items-center gap-4 border border-transparent p-3 transition-all duration-300 hover:border-black/[0.07] hover:bg-[#FAFAFA]"
                                                    >
                                                        {/* Icon */}
                                                        <div className="relative flex h-[52px] w-[52px] shrink-0 items-center justify-center overflow-hidden bg-[#F3F3F3] transition-colors duration-300 group-hover:bg-black">
                                                            <Icon
                                                                size={21}
                                                                strokeWidth={1.4}
                                                                className="text-black transition-all duration-300 group-hover:scale-110 group-hover:text-white"
                                                            />
                                                        </div>

                                                        {/* Text */}
                                                        <div className="min-w-0 flex-1">
                                                            <div className="flex items-center gap-2">
                                                                <h4 className="text-[12px] font-semibold tracking-tight text-black transition-transform duration-300 group-hover:translate-x-1">
                                                                    {category.title}
                                                                </h4>

                                                                <span className="text-[8px] text-black/25">
                                                                    {category.number}
                                                                </span>
                                                            </div>

                                                            <p className="mt-1 text-[10px] text-black/40">
                                                                {category.description}
                                                            </p>
                                                        </div>

                                                        {/* Arrow */}
                                                        <ArrowUpRight
                                                            size={16}
                                                            strokeWidth={1.5}
                                                            className="shrink-0 text-black/25 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-black"
                                                        />
                                                    </Link>
                                                </motion.div>
                                            );
                                        })}
                                    </div>

                                    {/* Quick Links */}
                                    <div className="mt-8 border-t border-black/[0.07] pt-6">
                                        <div className="mb-5 flex items-center gap-2">
                                            <Sparkles
                                                size={13}
                                                strokeWidth={1.5}
                                            />

                                            <span className="text-[9px] font-semibold uppercase tracking-[0.2em]">
                                                Explore More
                                            </span>
                                        </div>

                                        <div className="flex flex-wrap gap-x-6 gap-y-3">
                                            {quickLinks.map((item) => (
                                                <Link
                                                    key={item.title}
                                                    href={item.href}
                                                    onClick={handleClose}
                                                    className="group flex items-center gap-1 text-[9px] font-medium uppercase tracking-[0.1em] text-black/45 transition-colors hover:text-black"
                                                >
                                                    {item.title}

                                                    <ArrowUpRight
                                                        size={11}
                                                        className="opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                                    />
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Featured Image */}
                                <div className="group relative min-h-[440px] overflow-hidden bg-[#EAE8E3]">

                                    <motion.img
                                        initial={
                                            reduceMotion
                                                ? false
                                                : { scale: 1.12 }
                                        }
                                        animate={{ scale: 1 }}
                                        transition={{
                                            duration: 1.1,
                                            ease: "easeOut",
                                        }}
                                        src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85"
                                        alt="NOIR fashion edit"
                                        loading="lazy"
                                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/5" />

                                    {/* Top Label */}
                                    <div className="absolute left-6 right-6 top-6 flex items-center justify-between">
                                        <span className="text-[8px] font-semibold uppercase tracking-[0.2em] text-white/80">
                                            NOIR SELECTION
                                        </span>

                                        <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-white">
                                            <MoveUpRight size={13} />
                                        </span>
                                    </div>

                                    {/* Bottom Content */}
                                    <div className="absolute bottom-0 left-0 right-0 p-7">
                                        <motion.div
                                            initial={
                                                reduceMotion
                                                    ? false
                                                    : { opacity: 0, y: 15 }
                                            }
                                            animate={{
                                                opacity: 1,
                                                y: 0,
                                            }}
                                            transition={{
                                                delay: 0.2,
                                                duration: 0.5,
                                            }}
                                        >
                                            <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-white/60">
                                                NEW SEASON / 2026
                                            </span>

                                            <h3 className="mt-3 text-[32px] font-medium leading-[1.05] tracking-[-0.06em] text-white">
                                                Beyond
                                                <br />
                                                The Ordinary.
                                            </h3>

                                            <p className="mt-3 max-w-[190px] text-[10px] leading-5 text-white/65">
                                                Discover pieces that make
                                                every detail matter.
                                            </p>

                                            <Link
                                                href="/shop?sort=newest"
                                                onClick={handleClose}
                                                className="mt-6 flex h-11 w-full items-center justify-between bg-white px-4 text-[9px] font-semibold uppercase tracking-[0.15em] text-black transition-colors duration-300 hover:bg-black hover:text-white"
                                            >
                                                Discover New Arrivals

                                                <ArrowRight size={15} />
                                            </Link>
                                        </motion.div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Bar */}
                            <div className="flex items-center justify-between border-t border-black/[0.07] bg-[#FAFAFA] px-9 py-4">
                                <span className="text-[8px] font-medium uppercase tracking-[0.2em] text-black/35">
                                    BEYOND THE ORDINARY.
                                </span>

                                <span className="text-[8px] tracking-[0.15em] text-black/30">
                                    NOIR STUDIO © 2026
                                </span>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
}