"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowUpRight,
    ArrowUp,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";

const footerLinks = {
    explore: [
        { label: "Home", href: "/" },
        { label: "Shop All", href: "/shop" },
        { label: "Men", href: "/shop?gender=men" },
        { label: "Women", href: "/shop?gender=women" },
        { label: "New Arrivals", href: "/shop?filter=new" },
        { label: "Best Sellers", href: "/shop?filter=bestsellers" },
    ],
    support: [
        { label: "Contact Us", href: "/contact" },
        { label: "FAQs", href: "/faq" },
        { label: "Shipping & Returns", href: "/shipping" },
        { label: "Size Guide", href: "/size-guide" },
        { label: "Track Your Order", href: "/track-order" },
    ],
    company: [
        { label: "About NOIR", href: "/about" },
        { label: "Our Story", href: "/about" },
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms & Conditions", href: "/terms" },
    ],
};



export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <footer className="overflow-hidden bg-black text-white">
            <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
                {/* Top Section */}
                <div className="grid gap-14 border-b border-white/15 py-20 lg:grid-cols-[1.4fr_1fr] lg:gap-20 lg:py-28">
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <span className="mb-6 block text-[10px] font-medium uppercase tracking-[0.3em] text-white/40">
                            Beyond The Ordinary
                        </span>

                        <Link
                            href="/"
                            className="inline-block text-6xl font-semibold tracking-[-0.09em] transition-opacity hover:opacity-70 sm:text-8xl lg:text-[110px]"
                        >
                            NOIR<span className="text-white/35">.</span>
                        </Link>

                        <p className="mt-7 max-w-md text-sm leading-8 text-white/45">
                            Redefining modern essentials through timeless design,
                            thoughtful details, and uncompromising quality.
                        </p>

                    
                    </motion.div>

                    {/* Footer Links */}
                    <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
                        {[
                            { title: "Explore", links: footerLinks.explore },
                            { title: "Support", links: footerLinks.support },
                            { title: "Company", links: footerLinks.company },
                        ].map((group, index) => (
                            <motion.div
                                key={group.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.1,
                                }}
                            >
                                <h3 className="mb-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
                                    {group.title}
                                </h3>

                                <ul className="space-y-4">
                                    {group.links.map((link) => (
                                        <li key={link.label}>
                                            <Link
                                                href={link.href}
                                                className="group flex w-fit items-center gap-1 text-xs text-white/45 transition-colors duration-300 hover:text-white"
                                            >
                                                {link.label}

                                                <ArrowUpRight
                                                    size={11}
                                                    className="opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                                                />
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Contact Section */}
                <div className="grid gap-8 border-b border-white/15 py-10 sm:grid-cols-3">
                    <div className="flex items-center gap-4">
                        <Mail size={17} className="text-white/40" />
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                                Email Us
                            </p>
                            <a
                                href="mailto:hello@noir.com"
                                className="mt-1 block text-xs text-white/75 transition-colors hover:text-white"
                            >
                                hello@noir.com
                            </a>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Phone size={17} className="text-white/40" />
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                                Call Us
                            </p>
                            <a
                                href="tel:+10000000000"
                                className="mt-1 block text-xs text-white/75 transition-colors hover:text-white"
                            >
                                +1 000 000 0000
                            </a>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <MapPin size={17} className="text-white/40" />
                        <div>
                            <p className="text-[9px] uppercase tracking-[0.2em] text-white/35">
                                Location
                            </p>
                            <p className="mt-1 text-xs text-white/75">
                                Worldwide Shipping
                            </p>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="flex flex-col justify-between gap-6 py-7 sm:flex-row sm:items-center">
                    <p className="text-[10px] tracking-wide text-white/35">
                        © {new Date().getFullYear()} NOIR STUDIO. All rights reserved.
                    </p>

                    <div className="flex items-center gap-6">
                        <Link
                            href="/privacy"
                            className="text-[10px] text-white/35 transition-colors hover:text-white"
                        >
                            Privacy
                        </Link>

                        <Link
                            href="/terms"
                            className="text-[10px] text-white/35 transition-colors hover:text-white"
                        >
                            Terms
                        </Link>

                        <button
                            onClick={scrollToTop}
                            aria-label="Scroll to top"
                            className="group flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all duration-300 hover:bg-white hover:text-black"
                        >
                            <ArrowUp
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-1"
                            />
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom Brand Text */}
            <div className="overflow-hidden border-t border-white/[0.07] px-4 py-3">
                <p className="select-none text-center text-[9px] font-medium uppercase tracking-[0.5em] text-white/[0.18] sm:text-xs">
                    Designed for those who define their own style.
                </p>
            </div>
        </footer>
    );
}