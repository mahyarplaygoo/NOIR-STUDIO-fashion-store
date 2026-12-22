"use client";

import {
    memo,
    useCallback,
    useEffect,
    useState,
} from "react";

import Image from "next/image";
import Link from "next/link";

import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "framer-motion";

import {
    ArrowUpRight,
    Eye,
    Heart,
    ShoppingBag,
    Sparkles,
    Star,
    X,
} from "lucide-react";

import type { Product } from "@/types/product";
import { formatPrice } from "@/data/products";
import Pagination from "@/components/shop/Pagination";

import {
    getWishlist,
    toggleWishlist,
} from "@/lib/product-storage";

interface ProductGridProps {
    products: Product[];
}

interface ProductCardProps {
    product: Product;
    index: number;
    isWishlisted: boolean;
    onWishlistToggle: (id: number) => void;
    onQuickView: (product: Product) => void;
}

const ITEMS_PER_PAGE = 8;

const cardVariants = {
    hidden: {
        opacity: 0,
        y: 24,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
    exit: {
        opacity: 0,
        scale: 0.97,
        transition: {
            duration: 0.2,
        },
    },
};

const ProductCard = memo(function ProductCard({
    product,
    index,
    isWishlisted,
    onWishlistToggle,
    onQuickView,
}: ProductCardProps) {
    const shouldReduceMotion = useReducedMotion();

    const isSoldOut = product.stock <= 0;

    return (
        <motion.article
            layout="position"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{
                duration: shouldReduceMotion ? 0 : 0.5,
                delay: shouldReduceMotion
                    ? 0
                    : Math.min(index * 0.045, 0.25),
                ease: [0.22, 1, 0.36, 1],
            }}
            className="group min-w-0 bg-white"
        >
            {/* Image */}
            <div className="relative overflow-hidden bg-[#F3F3F1]">
                <Link
                    href={`/product/${product.slug}`}
                    aria-label={`View ${product.name}`}
                    className="relative block aspect-[3/4] overflow-hidden"
                >
                    <Image
                        src={product.thumbnail}
                        alt={product.name}
                        fill
                        sizes="
                            (max-width: 640px) 50vw,
                            (max-width: 1024px) 33vw,
                            25vw
                        "
                        className="
                            object-cover
                            transition-transform
                            duration-[900ms]
                            ease-[cubic-bezier(0.22,1,0.36,1)]
                            group-hover:scale-[1.055]
                        "
                    />

                    <div className="
                        pointer-events-none
                        absolute inset-0
                        bg-black/[0.025]
                        opacity-0
                        transition-opacity duration-500
                        group-hover:opacity-100
                    " />

                    <span className="
                        absolute bottom-4 left-4
                        text-[9px] font-medium
                        tracking-[0.2em]
                        text-white
                        opacity-0
                        transition-opacity duration-500
                        group-hover:opacity-100
                        drop-shadow-md
                    ">
                        NOIR — {String(index + 1).padStart(2, "0")}
                    </span>
                </Link>

                {/* Badges */}
                <div className="
                    absolute left-3 top-3
                    flex flex-col items-start gap-1.5
                    sm:left-4 sm:top-4
                ">
                    {product.isNew && (
                        <span className="
                            bg-white px-3 py-1.5
                            text-[8px] font-semibold
                            uppercase tracking-[0.16em]
                            text-black sm:text-[9px]
                        ">
                            New Arrival
                        </span>
                    )}

                    {product.isOnSale && (
                        <span className="
                            bg-black px-3 py-1.5
                            text-[8px] font-semibold
                            uppercase tracking-[0.16em]
                            text-white sm:text-[9px]
                        ">
                            Sale
                        </span>
                    )}

                    {isSoldOut && (
                        <span className="
                            border border-black/10
                            bg-white/95 px-3 py-1.5
                            text-[8px] font-semibold
                            uppercase tracking-[0.16em]
                            text-black sm:text-[9px]
                        ">
                            Sold Out
                        </span>
                    )}
                </div>

                {/* Actions */}
                <div className="
                    absolute right-3 top-3
                    flex flex-col gap-2
                    sm:right-4 sm:top-4
                ">
                    {/* Wishlist */}
                    <motion.button
                        whileTap={
                            shouldReduceMotion
                                ? undefined
                                : { scale: 0.85 }
                        }
                        onClick={() => onWishlistToggle(product.id)}
                        aria-label={
                            isWishlisted
                                ? "Remove from wishlist"
                                : "Add to wishlist"
                        }
                        aria-pressed={isWishlisted}
                        className={`
                            flex h-9 w-9 items-center justify-center
                            rounded-full bg-white/95
                            backdrop-blur-md
                            transition-colors duration-300
                            sm:h-10 sm:w-10
                            ${
                                isWishlisted
                                    ? "text-red-500"
                                    : "text-black hover:bg-black hover:text-white"
                            }
                        `}
                    >
                        <motion.div
                            animate={
                                isWishlisted
                                    ? { scale: [1, 1.25, 1] }
                                    : { scale: 1 }
                            }
                            transition={{ duration: 0.25 }}
                        >
                            <Heart
                                size={15}
                                strokeWidth={1.6}
                                fill={
                                    isWishlisted
                                        ? "currentColor"
                                        : "none"
                                }
                            />
                        </motion.div>
                    </motion.button>

                    {/* Quick View */}
                    <motion.button
                        whileTap={
                            shouldReduceMotion
                                ? undefined
                                : { scale: 0.85 }
                        }
                        onClick={() => onQuickView(product)}
                        aria-label={`Quick view ${product.name}`}
                        className="
                            flex h-9 w-9 items-center justify-center
                            rounded-full bg-white/95
                            text-black backdrop-blur-md
                            transition-colors duration-300
                            hover:bg-black hover:text-white
                            sm:h-10 sm:w-10
                        "
                    >
                        <Eye size={15} strokeWidth={1.6} />
                    </motion.button>
                </div>

                {/* Discover */}
                <Link
                    href={`/product/${product.slug}`}
                    className="
                        absolute bottom-0 left-0 right-0
                        hidden translate-y-full
                        items-center justify-between
                        bg-black px-5 py-4
                        text-white
                        transition-transform duration-500
                        ease-[cubic-bezier(0.22,1,0.36,1)]
                        group-hover:translate-y-0
                        sm:flex
                    "
                >
                    <span className="
                        text-[9px] font-medium
                        uppercase tracking-[0.2em]
                    ">
                        Discover Product
                    </span>

                    <ArrowUpRight size={15} />
                </Link>
            </div>

            {/* Information */}
            <div className="bg-white pt-4 sm:pt-5">
                <div className="
                    flex items-start justify-between gap-2
                ">
                    <div className="min-w-0">
                        <Link
                            href={`/product/${product.slug}`}
                            className="
                                inline-block
                                text-[11px] font-semibold
                                uppercase tracking-[0.07em]
                                text-black
                                transition-opacity duration-300
                                hover:opacity-50
                                sm:text-[12px]
                            "
                        >
                            {product.name}
                        </Link>

                        <p className="
                            mt-1.5 text-[9px]
                            uppercase tracking-[0.14em]
                            text-neutral-400
                        ">
                            {product.category}
                        </p>
                    </div>

                    <div className="
                        flex shrink-0 items-center gap-1 pt-0.5
                    ">
                        <Star
                            size={10}
                            fill="currentColor"
                            strokeWidth={1}
                        />

                        <span className="
                            text-[9px] font-medium
                            text-neutral-500
                        ">
                            {product.rating}
                        </span>
                    </div>
                </div>

                {/* Price */}
                <div className="
                    mt-3 flex flex-wrap
                    items-center gap-2
                ">
                    <span className="
                        text-[12px] font-semibold
                        tracking-wide text-black
                    ">
                        {formatPrice(product.price)}
                    </span>

                    {product.oldPrice && (
                        <span className="
                            text-[10px]
                            text-neutral-400 line-through
                        ">
                            {formatPrice(product.oldPrice)}
                        </span>
                    )}

                    {product.isOnSale && product.oldPrice && (
                        <span className="
                            text-[9px] font-medium text-red-500
                        ">
                            -
                            {Math.round(
                                ((product.oldPrice - product.price) /
                                    product.oldPrice) *
                                    100
                            )}
                            %
                        </span>
                    )}
                </div>

                {/* Colors */}
                {product.colors.length > 0 && (
                    <div className="
                        mt-3 flex items-center gap-1.5
                    ">
                        {product.colors.slice(0, 5).map((color) => (
                            <span
                                key={color.name}
                                title={color.name}
                                className="
                                    h-[11px] w-[11px]
                                    rounded-full
                                    border border-black/10
                                    transition-transform duration-300
                                    hover:scale-125
                                "
                                style={{
                                    backgroundColor: color.hex,
                                }}
                            />
                        ))}

                        {product.colors.length > 5 && (
                            <span className="
                                ml-1 text-[9px]
                                text-neutral-400
                            ">
                                +{product.colors.length - 5}
                            </span>
                        )}
                    </div>
                )}

                {/* Mobile Quick View */}
                <button
                    onClick={() => onQuickView(product)}
                    className="
                        mt-4 flex w-full
                        items-center justify-between
                        border-t border-black/10
                        pt-3
                        text-[9px] font-medium
                        uppercase tracking-[0.16em]
                        text-neutral-500
                        transition-colors duration-300
                        hover:text-black
                        sm:hidden
                    "
                >
                    Quick View
                    <ArrowUpRight size={13} />
                </button>
            </div>
        </motion.article>
    );
});

export default function ProductGrid({
    products,
}: ProductGridProps) {
    const [wishlist, setWishlist] = useState<number[]>([]);
    const [quickView, setQuickView] = useState<Product | null>(null);
    const [currentPage, setCurrentPage] = useState(1);

    const shouldReduceMotion = useReducedMotion();

    // --------------------------------------------------
    // Wishlist Synchronization
    // --------------------------------------------------

    const syncWishlist = useCallback(() => {
        setWishlist(getWishlist());
    }, []);

    useEffect(() => {
        syncWishlist();

        const handleWishlistUpdate = () => {
            syncWishlist();
        };

        const handleStorageUpdate = (event: StorageEvent) => {
            if (event.key === "noir-wishlist") {
                syncWishlist();
            }
        };

        window.addEventListener(
            "noir-wishlist-updated",
            handleWishlistUpdate
        );

        window.addEventListener("storage", handleStorageUpdate);

        return () => {
            window.removeEventListener(
                "noir-wishlist-updated",
                handleWishlistUpdate
            );

            window.removeEventListener("storage", handleStorageUpdate);
        };
    }, [syncWishlist]);

    // --------------------------------------------------
    // Pagination
    // --------------------------------------------------

    const totalPages = Math.ceil(products.length / ITEMS_PER_PAGE);

    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

    const visibleProducts = products.slice(
        startIndex,
        startIndex + ITEMS_PER_PAGE
    );

    useEffect(() => {
        setCurrentPage(1);
    }, [products]);

    const handlePageChange = useCallback((page: number) => {
        setCurrentPage(page);

        window.scrollTo({
            top:
                document.getElementById("product-collection")?.offsetTop ?? 0,
            behavior: "smooth",
        });
    }, []);

    // --------------------------------------------------
    // Wishlist Actions
    // --------------------------------------------------

    const handleWishlistToggle = useCallback((id: number) => {
        // Update real localStorage wishlist
        toggleWishlist(id);

        // Update this component
        setWishlist(getWishlist());

        // Notify Navbar, WishlistDropdown and other components
        window.dispatchEvent(
            new Event("noir-wishlist-updated")
        );
    }, []);

    // --------------------------------------------------
    // Quick View
    // --------------------------------------------------

    const openQuickView = useCallback((product: Product) => {
        setQuickView(product);
    }, []);

    const closeQuickView = useCallback(() => {
        setQuickView(null);
    }, []);

    useEffect(() => {
        if (!quickView) return;

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                closeQuickView();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [quickView, closeQuickView]);

    // --------------------------------------------------
    // Render
    // --------------------------------------------------

    return (
        <>
            {/* Product Collection */}
            <section
                id="product-collection"
                className="
                    relative w-full
                    bg-white text-black
                    px-5 pb-24
                    sm:px-8 lg:px-12
                "
                aria-label="Product collection"
            >
                {/* Collection Header */}
                <div className="
                    mb-7 flex items-center justify-between
                    border-b border-black/10 pb-4
                ">
                    <div className="flex items-center gap-3">
                        <span className="
                            h-1.5 w-1.5 rounded-full bg-black
                        " />

                        <span className="
                            text-[9px] font-medium
                            uppercase tracking-[0.2em]
                            text-neutral-500
                        ">
                            The NOIR Selection
                        </span>
                    </div>

                    <span className="
                        text-[9px] uppercase
                        tracking-[0.16em]
                        text-neutral-400
                    ">
                        {String(products.length).padStart(2, "0")} Products
                    </span>
                </div>

                {/* Product Grid */}
                <AnimatePresence mode="popLayout" initial={false}>
                    {visibleProducts.length > 0 ? (
                        <motion.div
                            layout
                            className="
                                grid grid-cols-2
                                gap-x-3 gap-y-10
                                sm:gap-x-5 sm:gap-y-14
                                lg:grid-cols-3
                                xl:grid-cols-4
                            "
                        >
                            {visibleProducts.map((product, index) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                    index={index}
                                    isWishlisted={wishlist.includes(product.id)}
                                    onWishlistToggle={handleWishlistToggle}
                                    onQuickView={openQuickView}
                                />
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{
                                opacity: 0,
                                y: 15,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                y: 10,
                            }}
                            transition={{
                                duration: shouldReduceMotion ? 0 : 0.35,
                            }}
                            className="
                                flex min-h-[420px]
                                flex-col items-center
                                justify-center
                                bg-white text-center
                            "
                        >
                            <div className="
                                mb-7 flex h-20 w-20
                                items-center justify-center
                                rounded-full
                                border border-black/10
                            ">
                                <ShoppingBag
                                    size={27}
                                    strokeWidth={1}
                                />
                            </div>

                            <span className="
                                text-[9px] font-medium
                                uppercase tracking-[0.25em]
                                text-neutral-400
                            ">
                                Nothing Here
                            </span>

                            <h3 className="
                                mt-4 text-2xl
                                font-light tracking-wide
                            ">
                                No Products Found.
                            </h3>

                            <p className="
                                mt-3 max-w-xs
                                text-[12px] leading-7
                                text-neutral-500
                            ">
                                We couldn&apos;t find any products
                                matching your selection.
                                Try adjusting your filters.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Pagination */}
                <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                />
            </section>

            {/* Quick View */}
            <AnimatePresence>
                {quickView && (
                    <motion.div
                        key="quick-view"
                        initial={{
                            opacity: 0,
                        }}
                        animate={{
                            opacity: 1,
                        }}
                        exit={{
                            opacity: 0,
                        }}
                        transition={{
                            duration: shouldReduceMotion ? 0 : 0.3,
                        }}
                        onClick={closeQuickView}
                        className="
                            fixed inset-0 z-[200]
                            flex items-center justify-center
                            overflow-y-auto
                            bg-white/70
                            p-3 backdrop-blur-md
                            sm:p-6
                        "
                    >
                        <motion.div
                            initial={{
                                opacity: 0,
                                y: 30,
                                scale: 0.98,
                            }}
                            animate={{
                                opacity: 1,
                                y: 0,
                                scale: 1,
                            }}
                            exit={{
                                opacity: 0,
                                y: 20,
                                scale: 0.98,
                            }}
                            transition={{
                                duration: shouldReduceMotion ? 0 : 0.4,
                                ease: [0.22, 1, 0.36, 1],
                            }}
                            onClick={(event) => event.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-label={quickView.name}
                            className="
                                relative my-auto
                                grid w-full max-w-4xl
                                overflow-hidden
                                border border-black/5
                                bg-white
                                shadow-[0_25px_100px_rgba(0,0,0,0.12)]
                                md:grid-cols-2
                            "
                        >
                            {/* Close */}
                            <button
                                onClick={closeQuickView}
                                aria-label="Close quick view"
                                className="
                                    absolute right-3 top-3 z-20
                                    flex h-10 w-10
                                    items-center justify-center
                                    rounded-full
                                    bg-white text-black
                                    shadow-sm
                                    transition-transform duration-300
                                    hover:rotate-90
                                "
                            >
                                <X size={17} strokeWidth={1.5} />
                            </button>

                            {/* Product Image */}
                            <div className="
                                relative aspect-[4/4.5]
                                overflow-hidden
                                bg-[#F3F3F1]
                                md:aspect-auto
                            ">
                                <Image
                                    src={quickView.thumbnail}
                                    alt={quickView.name}
                                    fill
                                    sizes="
                                        (max-width: 768px) 100vw,
                                        50vw
                                    "
                                    className="object-cover"
                                />

                                <div className="
                                    absolute bottom-5 left-5
                                    text-[9px] font-medium
                                    uppercase tracking-[0.2em]
                                    text-white drop-shadow-md
                                ">
                                    NOIR STUDIO — COLLECTION
                                </div>
                            </div>

                            {/* Product Details */}
                            <div className="
                                flex flex-col justify-center
                                bg-white
                                px-6 py-9
                                sm:px-10 sm:py-12
                            ">
                                <div className="
                                    flex items-center gap-2
                                    text-[9px] font-medium
                                    uppercase tracking-[0.22em]
                                    text-neutral-400
                                ">
                                    <Sparkles size={12} />
                                    NOIR ESSENTIALS
                                </div>

                                <h2 className="
                                    mt-5 max-w-sm
                                    text-2xl font-light
                                    uppercase leading-[1.35]
                                    tracking-wide text-black
                                    sm:text-3xl
                                ">
                                    {quickView.name}
                                </h2>

                                {/* Rating */}
                                <div className="
                                    mt-5 flex items-center gap-2
                                ">
                                    <div className="
                                        flex items-center gap-1
                                    ">
                                        <Star
                                            size={12}
                                            fill="currentColor"
                                        />

                                        <span className="
                                            text-[11px] font-medium
                                        ">
                                            {quickView.rating}
                                        </span>
                                    </div>

                                    <span className="
                                        text-[10px] text-neutral-400
                                    ">
                                        ({quickView.reviewsCount} Reviews)
                                    </span>
                                </div>

                                <div className="
                                    mt-6 h-px w-full bg-black/10
                                " />

                                {/* Description */}
                                <p className="
                                    mt-6 text-[12px]
                                    leading-7 text-neutral-500
                                ">
                                    {quickView.description}
                                </p>

                                {/* Price */}
                                <div className="
                                    mt-7 flex items-center gap-3
                                ">
                                    <span className="
                                        text-lg font-medium text-black
                                    ">
                                        {formatPrice(quickView.price)}
                                    </span>

                                    {quickView.oldPrice && (
                                        <span className="
                                            text-sm text-neutral-400
                                            line-through
                                        ">
                                            {formatPrice(quickView.oldPrice)}
                                        </span>
                                    )}
                                </div>

                                {/* Colors */}
                                {quickView.colors.length > 0 && (
                                    <div className="mt-7">
                                        <span className="
                                            text-[9px] font-medium
                                            uppercase tracking-[0.2em]
                                            text-neutral-400
                                        ">
                                            Available Colors
                                        </span>

                                        <div className="
                                            mt-3 flex items-center gap-2
                                        ">
                                            {quickView.colors.map((color) => (
                                                <span
                                                    key={color.name}
                                                    title={color.name}
                                                    className="
                                                        h-6 w-6 rounded-full
                                                        border border-black/10
                                                    "
                                                    style={{
                                                        backgroundColor: color.hex,
                                                    }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                )}

                                {/* Availability */}
                                <div className="
                                    mt-7 flex items-center gap-2
                                ">
                                    <span className={`
                                        h-1.5 w-1.5 rounded-full
                                        ${
                                            quickView.stock > 0
                                                ? "bg-green-600"
                                                : "bg-red-500"
                                        }
                                    `} />

                                    <span className="
                                        text-[9px] font-medium
                                        uppercase tracking-[0.16em]
                                        text-neutral-500
                                    ">
                                        {quickView.stock > 0
                                            ? "Available In Stock"
                                            : "Currently Sold Out"}
                                    </span>
                                </div>

                                {/* CTA */}
                                <Link
                                    href={`/product/${quickView.slug}`}
                                    className="
                                        group/btn mt-8 flex
                                        items-center justify-between
                                        bg-black px-6 py-5
                                        text-white
                                        transition-colors duration-300
                                        hover:bg-neutral-800
                                    "
                                >
                                    <span className="
                                        text-[10px] font-medium
                                        uppercase tracking-[0.2em]
                                    ">
                                        Explore Product
                                    </span>

                                    <ArrowUpRight
                                        size={17}
                                        strokeWidth={1.5}
                                        className="
                                            transition-transform duration-300
                                            group-hover/btn:-translate-y-1
                                            group-hover/btn:translate-x-1
                                        "
                                    />
                                </Link>

                                <div className="
                                    mt-5 flex items-center
                                    justify-between
                                    text-[8px] uppercase
                                    tracking-[0.18em]
                                    text-neutral-400
                                ">
                                    <span>BEYOND THE ORDINARY.</span>
                                    <span>NOIR © 2026</span>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}