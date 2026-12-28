"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
    Search,
    Menu,
    X,
    ArrowUpRight,
    UserRound,
    LogIn,
} from "lucide-react";

import CartDropdown from "@/components/cart/CartDropdown";
import WishlistDropdown from "@/components/wishlist/WishlistDropdown";
import ShopDropdown from "@/components/layout/ShopDropdown";
import SearchOverlay from "../search/SearchOverlay";
import AnnouncementBar from "./AnnouncementBar";

const navigation = [
    { name: "Home", href: "/" },
    { name: "Men", href: "/shop/men" },
    { name: "Women", href: "/shop/women" },
    { name: "Accessories", href: "/shop?category=accessories" },
];

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    // --------------------------------------------------
    // Mobile Menu Scroll Lock
    // --------------------------------------------------

    useEffect(() => {
        if (!mobileOpen) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                setMobileOpen(false);
            }
        };

        window.addEventListener("keydown", handleEscape);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [mobileOpen]);

    // --------------------------------------------------
    // Render
    // --------------------------------------------------

    return (
        <>
            <header className="sticky top-0 z-50 w-full bg-white">
                <AnnouncementBar />

                {/* Main Navbar */}
                <div className="border-b border-black/[0.07]">
                    <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-2 px-4 sm:h-[72px] sm:px-6 md:px-8 lg:h-[76px] lg:px-10 xl:px-12">

                        {/* Logo */}
                        <Link
                            href="/"
                            className="group relative z-10 flex shrink-0 items-center"
                        >
                            <span className="text-[27px] font-black tracking-[-0.09em] text-black transition-opacity duration-300 group-hover:opacity-60 sm:text-[30px]">
                                NOIR
                            </span>

                            <span className="ml-1 mt-5 text-[7px] font-medium tracking-[0.2em] text-black/50">
                                STUDIO
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-5 lg:flex xl:gap-8 2xl:gap-10">

                            <Link
                                href="/"
                                className="group relative whitespace-nowrap py-3 text-[10px] font-medium uppercase tracking-[0.1em] text-black/70 transition-colors duration-300 hover:text-black xl:text-[11px] xl:tracking-[0.12em]"
                            >
                                Home

                                <span className="absolute bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
                            </Link>

                            <ShopDropdown />

                            {navigation.slice(1).map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="group relative whitespace-nowrap py-3 text-[10px] font-medium uppercase tracking-[0.1em] text-black/70 transition-colors duration-300 hover:text-black xl:text-[11px] xl:tracking-[0.12em]"
                                >
                                    {item.name}

                                    <span className="absolute bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
                                </Link>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1 md:gap-2">

                            {/* Search */}
                            <button
                                type="button"
                                onClick={() => setSearchOpen(true)}
                                aria-label="Open search"
                                className="flex h-9 w-9 items-center justify-center text-black transition-colors hover:bg-black/[0.04] sm:h-10 sm:w-10"
                            >
                                <Search size={18} strokeWidth={1.5} />
                            </button>

                            {/* Wishlist */}
                            <WishlistDropdown />

                            {/* Cart */}
                            <CartDropdown />

                            {/* Desktop Auth */}
                            <div className="hidden items-center gap-1 border-l border-black/10 pl-2 lg:flex xl:gap-2 xl:pl-4">

                                <Link
                                    href="/auth/login"
                                    className="group flex h-10 items-center gap-1.5 px-2 text-[9px] font-semibold uppercase tracking-[0.08em] text-black/65 transition-colors hover:text-black xl:gap-2 xl:px-3 xl:text-[10px] xl:tracking-[0.12em]"
                                >
                                    <LogIn
                                        size={14}
                                        strokeWidth={1.6}
                                        className="transition-transform group-hover:translate-x-0.5"
                                    />

                                    Sign In
                                </Link>

                                <Link
                                    href="/auth/register"
                                    className="group flex h-10 items-center gap-2 bg-black px-3 text-[9px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-300 hover:bg-neutral-800 xl:gap-3 xl:px-4 xl:text-[10px] xl:tracking-[0.12em]"
                                >
                                    <span className="whitespace-nowrap">
                                        Create Account
                                    </span>

                                    <ArrowUpRight
                                        size={13}
                                        className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </Link>
                            </div>

                            {/* Mobile / Tablet Menu Button */}
                            <button
                                type="button"
                                onClick={() => setMobileOpen((prev) => !prev)}
                                aria-label="Toggle menu"
                                aria-expanded={mobileOpen}
                                className="flex h-9 w-9 shrink-0 items-center justify-center text-black transition-colors hover:bg-black/[0.04] sm:h-10 sm:w-10 lg:hidden"
                            >
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={mobileOpen ? "close" : "menu"}
                                        initial={{ opacity: 0, rotate: -45, scale: 0.8 }}
                                        animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                        exit={{ opacity: 0, rotate: 45, scale: 0.8 }}
                                        transition={{ duration: 0.15 }}
                                    >
                                        {mobileOpen ? (
                                            <X size={21} strokeWidth={1.5} />
                                        ) : (
                                            <Menu size={21} strokeWidth={1.5} />
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile / Tablet Navigation */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.25 }}
                            onClick={() => setMobileOpen(false)}
                            className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-[3px] lg:hidden"
                        />

                        {/* Navigation Panel */}
                        <motion.div
                            initial={{ opacity: 0, x: "100%" }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: "100%" }}
                            transition={{
                                duration: 0.35,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="
                                fixed right-0 top-0 z-[70]
                                flex h-dvh w-[min(85%,420px)]
                                flex-col overflow-y-auto overscroll-contain
                                bg-white px-6 pb-6 pt-8
                                sm:px-8 sm:pt-10
                                lg:hidden
                            "
                        >
                            {/* Mobile Header */}
                            <div className="mb-8 flex shrink-0 items-center justify-between border-b border-black/10 pb-5 sm:mb-10">
                                <Link
                                    href="/"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center"
                                >
                                    <span className="text-[28px] font-black tracking-[-0.09em] text-black">
                                        NOIR
                                    </span>

                                    <span className="ml-1 mt-5 text-[7px] font-medium tracking-[0.2em] text-black/50">
                                        STUDIO
                                    </span>
                                </Link>

                                <button
                                    type="button"
                                    onClick={() => setMobileOpen(false)}
                                    aria-label="Close menu"
                                    className="flex h-10 w-10 items-center justify-center text-black transition-colors hover:bg-black/[0.05]"
                                >
                                    <X size={21} strokeWidth={1.5} />
                                </button>
                            </div>

                            {/* Section Label */}
                            <div className="mb-4 shrink-0">
                                <span className="text-[9px] font-medium uppercase tracking-[0.25em] text-black/40">
                                    Navigation
                                </span>
                            </div>

                            {/* Mobile Links */}
                            <nav className="flex shrink-0 flex-col">
                                {[
                                    { name: "Home", href: "/" },
                                    { name: "Shop", href: "/shop" },
                                    ...navigation.slice(1),
                                ].map((item, index) => (
                                    <motion.div
                                        key={item.name}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{
                                            delay: index * 0.06,
                                        }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="group flex items-center justify-between border-b border-black/[0.07] py-4 text-[20px] font-medium tracking-tight text-black transition-colors hover:text-black/50 sm:py-5 sm:text-[22px]"
                                        >
                                            {item.name}

                                            <ArrowUpRight
                                                size={18}
                                                strokeWidth={1.5}
                                                className="opacity-40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                                            />
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            {/* Mobile Auth */}
                            <div className="mt-8 grid shrink-0 grid-cols-2 gap-3 sm:mt-9">
                                <Link
                                    href="/auth/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex h-12 items-center justify-center gap-2 border text-black/100 border-black/15 text-[9px] font-semibold uppercase tracking-[0.1em] transition-colors hover:bg-neutral-100 sm:h-14 sm:text-[10px]"
                                >
                                    <LogIn size={15} />
                                    Sign In
                                </Link>

                                <Link
                                    href="/auth/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex h-12 items-center justify-center gap-2 bg-black text-[9px] font-semibold uppercase tracking-[0.08em] text-white transition-colors hover:bg-neutral-800 sm:h-14 sm:text-[10px] sm:tracking-[0.1em]"
                                >
                                    <UserRound size={15} />
                                    Register
                                </Link>
                            </div>

                            {/* Mobile Footer */}
                            <div className="mt-auto shrink-0 border-t border-black/10 pt-7 sm:pt-8">
                                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMobileOpen(false);
                                            setSearchOpen(true);
                                        }}
                                        className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-black/70 transition-colors hover:text-black sm:text-xs"
                                    >
                                        <Search size={16} />
                                        Search
                                    </button>

                                    <Link
                                        href="/wishlist"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-black/70 transition-colors hover:text-black sm:text-xs"
                                    >
                                        <span className="text-base">♡</span>
                                        Wishlist
                                    </Link>

                                    <Link
                                        href="/cart"
                                        onClick={() => setMobileOpen(false)}
                                        className="flex items-center gap-2 text-[10px] uppercase tracking-wider text-black/70 transition-colors hover:text-black sm:text-xs"
                                    >
                                        <span className="text-base">＋</span>
                                        Cart
                                    </Link>
                                </div>

                                <p className="mt-7 text-[8px] uppercase tracking-[0.2em] text-black/35 sm:text-[9px]">
                                    © 2026 NOIR STUDIO
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

            {/* Search Overlay */}
            <SearchOverlay
                open={searchOpen}
                onClose={() => setSearchOpen(false)}
            />
        </>
    );
}