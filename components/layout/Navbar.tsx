"use client";

import { useState } from "react";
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

    return (
        <>
            <header className="sticky top-0 z-50 w-full bg-white">
                <AnnouncementBar />

                {/* Main Navbar */}
                <div className="border-b border-black/[0.07]">
                    <div className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12">

                        {/* Logo */}
                        <Link
                            href="/"
                            className="group relative z-10 flex items-center"
                        >
                            <span className="text-[30px] font-black tracking-[-0.09em] text-black transition-opacity duration-300 group-hover:opacity-60">
                                NOIR
                            </span>

                            <span className="ml-1 mt-5 text-[7px] font-medium tracking-[0.2em] text-black/50">
                                STUDIO
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-8 lg:flex xl:gap-10">

                            <Link
                                href="/"
                                className="group relative py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-black/70 transition-colors duration-300 hover:text-black"
                            >
                                Home
                                <span className="absolute bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
                            </Link>

                            <ShopDropdown />

                            {navigation.slice(1).map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="group relative py-3 text-[11px] font-medium uppercase tracking-[0.12em] text-black/70 transition-colors duration-300 hover:text-black"
                                >
                                    {item.name}

                                    <span className="absolute bottom-1 left-0 h-px w-0 bg-black transition-all duration-300 group-hover:w-full" />
                                </Link>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center gap-1 sm:gap-2">

                            {/* Search */}
                            <button
                                onClick={() => setSearchOpen(true)}
                                aria-label="Open search"
                                className="hidden h-10 w-10 items-center justify-center text-black transition-colors hover:bg-black/[0.04] sm:flex"
                            >
                                <Search size={19} strokeWidth={1.5} />
                            </button>

                            <WishlistDropdown />

                            <CartDropdown />

                            {/* Desktop Auth */}
                            <div className="hidden items-center gap-2 border-l border-black/10 pl-4 sm:flex">

                                <Link
                                    href="/auth/login"
                                    className="group flex h-10 items-center gap-2 px-3 text-[10px] font-semibold uppercase tracking-[0.12em] text-black/65 transition-colors hover:text-black"
                                >
                                    <LogIn
                                        size={15}
                                        strokeWidth={1.6}
                                        className="transition-transform group-hover:translate-x-0.5"
                                    />
                                    Sign In
                                </Link>

                                <Link
                                    href="/auth/register"
                                    className="group flex h-10 items-center gap-3 bg-black px-4 text-[10px] font-semibold uppercase tracking-[0.12em] text-white transition-colors duration-300 hover:bg-neutral-800"
                                >
                                    Create Account

                                    <ArrowUpRight
                                        size={14}
                                        className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                    />
                                </Link>
                            </div>

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileOpen((prev) => !prev)}
                                aria-label="Toggle menu"
                                aria-expanded={mobileOpen}
                                className="flex h-10 w-10 items-center justify-center text-black transition-colors hover:bg-black/[0.04] lg:hidden"
                            >
                                {mobileOpen ? (
                                    <X size={21} strokeWidth={1.5} />
                                ) : (
                                    <Menu size={21} strokeWidth={1.5} />
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {mobileOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileOpen(false)}
                            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] lg:hidden"
                        />

                        <motion.div
                            initial={{ opacity: 0, x: "100%" }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: "100%" }}
                            transition={{
                                duration: 0.35,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            className="fixed right-0 top-0 z-50 flex h-dvh w-[85%] max-w-[400px] flex-col overflow-y-auto bg-white px-7 pt-28 lg:hidden"
                        >
                            {/* Mobile Header */}
                            <div className="mb-10 flex items-center justify-between border-b border-black/10 pb-5">
                                <span className="text-[10px] uppercase tracking-[0.25em] text-black/40">
                                    Navigation
                                </span>

                                <button
                                    onClick={() => setMobileOpen(false)}
                                    aria-label="Close menu"
                                >
                                    <X size={20} strokeWidth={1.5} />
                                </button>
                            </div>

                            {/* Mobile Links */}
                            <nav className="flex flex-col">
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
                                            delay: index * 0.07,
                                        }}
                                    >
                                        <Link
                                            href={item.href}
                                            onClick={() => setMobileOpen(false)}
                                            className="group flex items-center justify-between border-b border-black/[0.07] py-5 text-[22px] font-medium tracking-tight text-black transition-colors hover:text-black/50"
                                        >
                                            {item.name}

                                            <ArrowUpRight
                                                size={18}
                                                strokeWidth={1.5}
                                                className="opacity-0 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:opacity-100"
                                            />
                                        </Link>
                                    </motion.div>
                                ))}
                            </nav>

                            {/* Mobile Auth */}
                            <div className="mt-9 grid grid-cols-2 gap-3">
                                <Link
                                    href="/auth/login"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex h-14 items-center justify-center gap-2 border border-black/15 text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-neutral-100"
                                >
                                    <LogIn size={15} />
                                    Sign In
                                </Link>

                                <Link
                                    href="/auth/register"
                                    onClick={() => setMobileOpen(false)}
                                    className="flex h-14 items-center justify-center gap-2 bg-black text-[10px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-neutral-800"
                                >
                                    <UserRound size={15} />
                                    Register
                                </Link>
                            </div>

                            {/* Mobile Footer */}
                            <div className="mt-auto border-t border-black/10 py-8">
                                <div className="flex items-center gap-6">

                                    <button
                                        onClick={() => {
                                            setMobileOpen(false);
                                            setSearchOpen(true);
                                        }}
                                        className="flex items-center gap-2 text-xs uppercase tracking-wider"
                                    >
                                        <Search size={16} />
                                        Search
                                    </button>

                                    <Link
                                        href="/wishlist"
                                        className="flex items-center gap-2 text-xs uppercase tracking-wider"
                                        onClick={() => setMobileOpen(false)}
                                    >
                                        <span>♡</span>
                                        Wishlist
                                    </Link>
                                </div>

                                <p className="mt-8 text-[9px] uppercase tracking-[0.2em] text-black/35">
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