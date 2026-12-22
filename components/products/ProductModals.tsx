"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";

import { X } from "lucide-react";

import type { Product } from "@/types/product";

interface ProductModalsProps {
    product: Product;
    images: string[];
    activeImage: number;

    zoomOpen: boolean;
    sizeGuideOpen: boolean;

    onCloseZoom: () => void;
    onCloseSizeGuide: () => void;
}

const sizeGuide = [
    { size: "XS", chest: "84-88", waist: "68-72", hips: "86-90" },
    { size: "S", chest: "88-92", waist: "72-76", hips: "90-94" },
    { size: "M", chest: "92-100", waist: "76-84", hips: "94-102" },
    { size: "L", chest: "100-108", waist: "84-92", hips: "102-110" },
    { size: "XL", chest: "108-116", waist: "92-100", hips: "110-118" },
    { size: "XXL", chest: "116-124", waist: "100-108", hips: "118-126" },
];

export default function ProductModals({
    product,
    images,
    activeImage,
    zoomOpen,
    sizeGuideOpen,
    onCloseZoom,
    onCloseSizeGuide,
}: ProductModalsProps) {
    return (
        <>
            {/* Size Guide */}
            <AnimatePresence>
                {sizeGuideOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onCloseSizeGuide}
                        className="fixed inset-0 z-[120] flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 25, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 20, scale: 0.97 }}
                            transition={{ duration: 0.3 }}
                            onClick={(event) => event.stopPropagation()}
                            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-6 sm:p-10"
                        >
                            <button
                                onClick={onCloseSizeGuide}
                                aria-label="Close size guide"
                                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center border border-neutral-200 transition-colors hover:bg-black hover:text-white"
                            >
                                <X size={16} />
                            </button>

                            <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-400">
                                NOIR SIZE GUIDE
                            </span>

                            <h2 className="mt-4 text-3xl font-light tracking-tight">
                                Find Your Perfect Fit
                            </h2>

                            <p className="mt-3 text-xs leading-6 text-neutral-500">
                                All measurements are in centimeters.
                                Choose the size that best matches your measurements.
                            </p>

                            <div className="mt-8 overflow-x-auto">
                                <table className="w-full min-w-[450px] border-collapse text-left">
                                    <thead>
                                        <tr className="border-b border-neutral-200 text-[9px] uppercase tracking-wider text-neutral-400">
                                            <th className="py-4">Size</th>
                                            <th className="py-4">Chest</th>
                                            <th className="py-4">Waist</th>
                                            <th className="py-4">Hips</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {sizeGuide.map((item) => (
                                            <tr
                                                key={item.size}
                                                className={`border-b border-neutral-100 text-xs ${
                                                    product.sizes.includes(item.size)
                                                        ? "text-black"
                                                        : "text-neutral-300"
                                                }`}
                                            >
                                                <td className="py-4 font-medium">
                                                    {item.size}
                                                </td>

                                                <td className="py-4">
                                                    {item.chest}
                                                </td>

                                                <td className="py-4">
                                                    {item.waist}
                                                </td>

                                                <td className="py-4">
                                                    {item.hips}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <button
                                onClick={onCloseSizeGuide}
                                className="mt-8 w-full bg-black py-4 text-[10px] uppercase tracking-[0.2em] text-white transition-colors hover:bg-neutral-800"
                            >
                                Got It
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Image Zoom */}
            <AnimatePresence>
                {zoomOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onCloseZoom}
                        className="fixed inset-0 z-[130] flex items-center justify-center bg-black/95 p-5"
                    >
                        <button
                            onClick={onCloseZoom}
                            aria-label="Close image"
                            className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center border border-white/30 text-white transition-colors hover:bg-white hover:text-black"
                        >
                            <X size={20} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.95 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.95 }}
                            className="relative h-[85vh] w-full max-w-4xl"
                            onClick={(event) => event.stopPropagation()}
                        >
                            <Image
                                src={images[activeImage] || product.thumbnail}
                                alt={product.name}
                                fill
                                sizes="90vw"
                                className="object-contain"
                            />
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}