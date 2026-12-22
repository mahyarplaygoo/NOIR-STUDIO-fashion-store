"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ZoomIn } from "lucide-react";

import type { Product } from "@/types/product";

interface ProductGalleryProps {
    product: Product;
    images: string[];
    activeImage: number;
    onImageChange: (index: number) => void;
    onZoom: () => void;
}

export default function ProductGallery({
    product,
    images,
    activeImage,
    onImageChange,
    onZoom,
}: ProductGalleryProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
            }}
            className="min-w-0"
        >
            <div className="grid gap-3 sm:grid-cols-[82px_1fr] lg:gap-5">

                {/* Thumbnails */}
                <div className="order-2 flex gap-3 overflow-x-auto sm:order-1 sm:flex-col">
                    {images.map((image, index) => (
                        <button
                            key={`${image}-${index}`}
                            onClick={() => onImageChange(index)}
                            aria-label={`View image ${index + 1}`}
                            aria-pressed={activeImage === index}
                            className={`relative h-[90px] w-[75px] shrink-0 overflow-hidden bg-[#F5F5F5] transition-all duration-300 sm:h-[105px] sm:w-full ${
                                activeImage === index
                                    ? "ring-1 ring-black"
                                    : "opacity-55 hover:opacity-100"
                            }`}
                        >
                            <Image
                                src={image}
                                alt={`${product.name} view ${index + 1}`}
                                fill
                                sizes="100px"
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>

                {/* Main Image */}
                <div
                    className="group relative order-1 aspect-[4/5] cursor-zoom-in overflow-hidden bg-[#F5F5F5] sm:order-2"
                    onClick={onZoom}
                >
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeImage}
                            initial={{ opacity: 0, scale: 1.02 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.35 }}
                            className="absolute inset-0"
                        >
                            <Image
                                src={images[activeImage] || product.thumbnail}
                                alt={product.name}
                                fill
                                priority
                                sizes="(max-width: 1024px) 100vw, 55vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                        </motion.div>
                    </AnimatePresence>

                    {/* Product Badges */}
                    <div className="absolute left-5 top-5 z-10 flex flex-col gap-2">
                        {product.isNew && (
                            <span className="bg-white px-4 py-2 text-[9px] uppercase tracking-[0.2em]">
                                New Arrival
                            </span>
                        )}

                        {product.isOnSale && (
                            <span className="bg-black px-4 py-2 text-[9px] uppercase tracking-[0.2em] text-white">
                                Sale
                            </span>
                        )}
                    </div>

                    {/* Zoom Button */}
                    <button
                        onClick={(event) => {
                            event.stopPropagation();
                            onZoom();
                        }}
                        aria-label="Zoom product image"
                        className="absolute bottom-5 right-5 flex h-11 w-11 items-center justify-center bg-white/90 opacity-0 transition-all duration-300 group-hover:opacity-100"
                    >
                        <ZoomIn size={17} strokeWidth={1.5} />
                    </button>

                    {/* Image Counter */}
                    <div className="absolute bottom-5 left-5 bg-white/90 px-3 py-2 text-[9px] tracking-widest">
                        {String(activeImage + 1).padStart(2, "0")}
                        {" / "}
                        {String(images.length).padStart(2, "0")}
                    </div>
                </div>
            </div>

            <div className="mt-5 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-neutral-400">
                <span>NOIR — PRODUCT DETAILS</span>

                <span>
                    {images.length} PRODUCT IMAGES
                </span>
            </div>
        </motion.div>
    );
}