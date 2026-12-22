"use client";

import { useEffect, useState } from "react";

import { AnimatePresence, motion } from "framer-motion";

import {
    ArrowUpRight,
    Check,
    Heart,
    Minus,
    Package,
    Plus,
    RotateCcw,
    Ruler,
    ShieldCheck,
    ShoppingBag,
    Star,
    Truck,
} from "lucide-react";

import type { Product } from "@/types/product";

import { formatPrice } from "@/data/products";

import {
    addToCart,
    toggleWishlist,
    isInWishlist,
} from "@/lib/product-storage";

interface ProductPurchasePanelProps {
    product: Product;
    onNotification: (message: string) => void;
    onOpenSizeGuide: () => void;
}

export default function ProductPurchasePanel({
    product,
    onNotification,
    onOpenSizeGuide,
}: ProductPurchasePanelProps) {
    const [selectedColor, setSelectedColor] = useState(
        product.colors[0]?.name ?? ""
    );

    const [selectedSize, setSelectedSize] = useState("");

    const [quantity, setQuantity] = useState(1);

    const [wishlisted, setWishlisted] = useState(false);

    const [added, setAdded] = useState(false);

    useEffect(() => {
        setWishlisted(isInWishlist(product.id));
    }, [product.id]);

    const isOutOfStock = product.stock <= 0;

    const discount = product.oldPrice
        ? Math.round(
              ((product.oldPrice - product.price) / product.oldPrice) * 100
          )
        : 0;

    const handleWishlist = () => {
        const updated = toggleWishlist(product.id);

        setWishlisted(updated);

        window.dispatchEvent(new Event("noir-wishlist-updated"));

        onNotification(
            updated
                ? "Added to your wishlist"
                : "Removed from your wishlist"
        );
    };

    const handleAddToCart = () => {
        if (isOutOfStock) {
            onNotification("This product is out of stock");
            return;
        }

        if (product.sizes.length > 0 && !selectedSize) {
            onNotification("Please select a size");
            return;
        }

        if (product.colors.length > 0 && !selectedColor) {
            onNotification("Please select a color");
            return;
        }

        const result = addToCart({
            product,
            color: selectedColor,
            size: selectedSize,
            quantity,
        });

        if (!result.success) {
            onNotification(result.message);
            return;
        }

        setAdded(true);

        onNotification("Successfully added to your bag");

        window.dispatchEvent(new Event("noir-cart-updated"));

        window.setTimeout(() => {
            setAdded(false);
        }, 1800);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.7,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
            }}
        >
            {/* Header */}
            <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-400">
                    NOIR COLLECTION / 2026
                </span>

                <button
                    onClick={handleWishlist}
                    aria-label="Toggle wishlist"
                    aria-pressed={wishlisted}
                    className="flex h-11 w-11 items-center justify-center border border-neutral-200 transition-all duration-300 hover:border-black"
                >
                    <Heart
                        size={18}
                        strokeWidth={1.5}
                        className={`transition-all duration-300 ${
                            wishlisted
                                ? "fill-black text-black"
                                : "text-black"
                        }`}
                    />
                </button>
            </div>

            {/* Product Title */}
            <div className="mt-8">
                <p className="text-[10px] uppercase tracking-[0.2em] text-neutral-400">
                    {product.category}
                </p>

                <h1 className="mt-3 text-3xl font-light leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl">
                    {product.name}
                </h1>

                <div className="mt-5 flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, index) => (
                            <Star
                                key={index}
                                size={12}
                                className={
                                    index < Math.round(product.rating)
                                        ? "fill-black text-black"
                                        : "text-neutral-300"
                                }
                            />
                        ))}
                    </div>

                    <span className="text-[10px] text-neutral-400">
                        {product.rating.toFixed(1)} / 5
                    </span>

                    <span className="h-3 w-px bg-neutral-200" />

                    <span className="text-[10px] text-neutral-400">
                        {product.reviewsCount} Reviews
                    </span>
                </div>
            </div>

            {/* Price */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-b border-neutral-200 pb-8">
                <span className="text-2xl font-medium tracking-tight">
                    {formatPrice(product.price)}
                </span>

                {product.oldPrice && (
                    <>
                        <span className="text-sm text-neutral-400 line-through">
                            {formatPrice(product.oldPrice)}
                        </span>

                        <span className="bg-black px-3 py-1.5 text-[9px] uppercase tracking-wider text-white">
                            {discount}% OFF
                        </span>
                    </>
                )}
            </div>

            {/* Description */}
            <p className="mt-7 max-w-xl text-sm leading-8 text-neutral-500">
                {product.description}
            </p>

            {/* Colors */}
            {product.colors.length > 0 && (
                <div className="mt-9">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] uppercase tracking-[0.2em]">
                                Color
                            </span>

                            <span className="text-[10px] text-neutral-400">
                                / {selectedColor}
                            </span>
                        </div>

                        <span className="text-[9px] uppercase tracking-widest text-neutral-400">
                            {product.colors.length} OPTIONS
                        </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-4">
                        {product.colors.map((color) => (
                            <motion.button
                                key={color.name}
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setSelectedColor(color.name)}
                                title={color.name}
                                aria-label={`Select ${color.name}`}
                                aria-pressed={selectedColor === color.name}
                                className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                                    selectedColor === color.name
                                        ? "ring-1 ring-black ring-offset-4"
                                        : "hover:ring-1 hover:ring-neutral-300 hover:ring-offset-2"
                                }`}
                            >
                                <span
                                    className="h-8 w-8 rounded-full border border-black/10"
                                    style={{
                                        backgroundColor: color.hex,
                                    }}
                                />

                                {selectedColor === color.name && (
                                    <span className="absolute inset-0 flex items-center justify-center">
                                        <Check
                                            size={14}
                                            className={[
                                                "Black",
                                                "Navy",
                                                "Brown",
                                                "Charcoal",
                                            ].includes(color.name)
                                                ? "text-white"
                                                : "text-black"}
                                        />
                                    </span>
                                )}
                            </motion.button>
                        ))}
                    </div>
                </div>
            )}

            {/* Sizes */}
            {product.sizes.length > 0 && (
                <div className="mt-10">
                    <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase tracking-[0.2em]">
                            Select Size
                        </span>

                        <button
                            onClick={onOpenSizeGuide}
                            className="group flex items-center gap-2 text-[10px] text-neutral-500 transition-colors hover:text-black"
                        >
                            <Ruler size={14} />

                            Size Guide

                            <ArrowUpRight
                                size={12}
                                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                        </button>
                    </div>

                    <div className="mt-5 grid grid-cols-6 gap-2">
                        {product.sizes.map((size) => (
                            <motion.button
                                key={size}
                                whileTap={{ scale: 0.94 }}
                                onClick={() => setSelectedSize(size)}
                                aria-pressed={selectedSize === size}
                                className={`flex h-12 items-center justify-center border text-[11px] transition-all duration-300 ${
                                    selectedSize === size
                                        ? "border-black bg-black text-white"
                                        : "border-neutral-200 bg-white text-neutral-600 hover:border-black hover:text-black"
                                }`}
                            >
                                {size}
                            </motion.button>
                        ))}
                    </div>
                </div>
            )}

            {/* Stock */}
            <div className="mt-8 flex items-center justify-between border-y border-neutral-200 py-5">
                <div className="flex items-center gap-3">
                    <span
                        className={`h-2 w-2 rounded-full ${
                            product.stock <= 0
                                ? "bg-red-500"
                                : product.stock <= 5
                                  ? "bg-amber-500"
                                  : "bg-green-600"
                        }`}
                    />

                    <span className="text-[10px] uppercase tracking-[0.15em]">
                        {product.stock <= 0
                            ? "Out of Stock"
                            : product.stock <= 5
                              ? "Only Few Left"
                              : "In Stock"}
                    </span>
                </div>

                <span className="text-[10px] text-neutral-400">
                    {product.stock > 0
                        ? `${product.stock} AVAILABLE`
                        : "CURRENTLY UNAVAILABLE"}
                </span>
            </div>

            {/* Quantity & Cart */}
            <div className="mt-8 grid grid-cols-[120px_1fr] gap-3">
                <div className="flex h-14 items-center justify-between border border-neutral-200 px-3">
                    <button
                        onClick={() =>
                            setQuantity((prev) => Math.max(1, prev - 1))
                        }
                        disabled={quantity <= 1}
                        aria-label="Decrease quantity"
                        className="text-neutral-500 transition-colors hover:text-black disabled:opacity-30"
                    >
                        <Minus size={15} />
                    </button>

                    <span className="text-sm tabular-nums">
                        {quantity}
                    </span>

                    <button
                        onClick={() =>
                            setQuantity((prev) =>
                                Math.min(product.stock, prev + 1)
                            )
                        }
                        disabled={quantity >= product.stock}
                        aria-label="Increase quantity"
                        className="text-neutral-500 transition-colors hover:text-black disabled:opacity-30"
                    >
                        <Plus size={15} />
                    </button>
                </div>

                <motion.button
                    whileTap={!isOutOfStock ? { scale: 0.98 } : undefined}
                    onClick={handleAddToCart}
                    disabled={isOutOfStock}
                    className={`relative flex h-14 items-center justify-center gap-3 overflow-hidden text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                        isOutOfStock
                            ? "cursor-not-allowed bg-neutral-200 text-neutral-400"
                            : "bg-black text-white hover:bg-neutral-800"
                    }`}
                >
                    <AnimatePresence mode="wait">
                        {added ? (
                            <motion.span
                                key="added"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="flex items-center gap-3"
                            >
                                <Check size={16} />
                                Added To Bag
                            </motion.span>
                        ) : (
                            <motion.span
                                key="add"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="flex items-center gap-3"
                            >
                                <ShoppingBag size={16} />

                                {isOutOfStock ? "Out Of Stock" : "Add To Bag"}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </motion.button>
            </div>

            {/* Benefits */}
            <div className="mt-9 grid grid-cols-2 gap-5 border-b border-neutral-200 pb-8">
                <Benefit
                    icon={<Truck size={19} />}
                    title="Complimentary Shipping"
                    description="On orders over $150"
                />

                <Benefit
                    icon={<RotateCcw size={19} />}
                    title="Easy Returns"
                    description="30-day return policy"
                />

                <Benefit
                    icon={<ShieldCheck size={19} />}
                    title="Secure Payment"
                    description="Protected checkout"
                />

                <Benefit
                    icon={<Package size={19} />}
                    title="Premium Quality"
                    description="Carefully selected materials"
                />
            </div>
        </motion.div>
    );
}

function Benefit({
    icon,
    title,
    description,
}: {
    icon: React.ReactNode;
    title: string;
    description: string;
}) {
    return (
        <div className="flex items-center gap-3">
            <span className="shrink-0 text-neutral-500">
                {icon}
            </span>

            <div>
                <p className="text-[10px]">{title}</p>

                <p className="mt-1 text-[9px] text-neutral-400">
                    {description}
                </p>
            </div>
        </div>
    );
}