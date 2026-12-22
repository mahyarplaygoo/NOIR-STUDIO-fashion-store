"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import type { Product } from "@/types/product";

import ProductGallery from "./ProductGallery";
import ProductPurchasePanel from "./ProductPurchasePanel";
import ProductAccordions from "./ProductAccordions";
import ProductModals from "./ProductModals";
import ProductNotification from "./ProductNotification";
import { getCart, clearCart } from "@/lib/product-storage";
interface ProductPageClientProps {
    product: Product;
}

export default function ProductPageClient({
    product,
}: ProductPageClientProps) {
    const [activeImage, setActiveImage] = useState(0);

    const [zoomOpen, setZoomOpen] = useState(false);
    const [sizeGuideOpen, setSizeGuideOpen] = useState(false);

    const [notification, setNotification] = useState("");

    const images = product.images?.length
        ? product.images
        : [product.thumbnail];

    const showNotification = (message: string) => {
        setNotification(message);
    };

    return (
        <>
            <ProductNotification
                message={notification}
                onClose={() => setNotification("")}
            />

            {/* Breadcrumb */}
            <div className="mx-auto max-w-[1600px] px-5 pt-8 sm:px-10 lg:px-20">
                <nav className="flex flex-wrap items-center gap-3 text-[9px] uppercase tracking-[0.18em] text-neutral-400">
                    <Link href="/" className="transition-colors hover:text-black">
                        Home
                    </Link>

                    <span>/</span>

                    <Link href="/shop" className="transition-colors hover:text-black">
                        Shop
                    </Link>

                    <span>/</span>

                    <span>{product.category}</span>

                    <span>/</span>

                    <span className="max-w-[180px] truncate text-black">
                        {product.name}
                    </span>
                </nav>
            </div>

            {/* Main Product */}
            <section className="mx-auto grid max-w-[1600px] gap-12 px-5 pb-20 pt-10 sm:px-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20 lg:px-20 lg:pb-28 lg:pt-14">

                <ProductGallery
                    product={product}
                    images={images}
                    activeImage={activeImage}
                    onImageChange={setActiveImage}
                    onZoom={() => setZoomOpen(true)}
                />

                <div className="min-w-0">
                    <ProductPurchasePanel
                        product={product}
                        onNotification={showNotification}
                        onOpenSizeGuide={() => setSizeGuideOpen(true)}
                    />

                    <ProductAccordions product={product} />
                </div>
            </section>

            {/* Editorial Strip */}
            <section className="overflow-hidden bg-[#F5F4F1]">
                <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-7 px-6 py-16 text-center sm:px-12 lg:flex-row lg:px-20 lg:py-20 lg:text-left">

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-400">
                            THE NOIR EXPERIENCE
                        </span>

                        <h2 className="mt-4 text-3xl font-light tracking-[-0.04em] sm:text-4xl">
                            Designed to be{" "}
                            <span className="font-serif italic">
                                remembered.
                            </span>
                        </h2>
                    </motion.div>

                    <Link
                        href="/shop"
                        className="group flex items-center gap-4 border-b border-black pb-3 text-[10px] uppercase tracking-[0.2em]"
                    >
                        Explore More

                        <ArrowRight
                            size={15}
                            className="transition-transform duration-300 group-hover:translate-x-2"
                        />
                    </Link>
                </div>
            </section>

            {/* Modals */}
            <ProductModals
                product={product}
                images={images}
                activeImage={activeImage}
                zoomOpen={zoomOpen}
                sizeGuideOpen={sizeGuideOpen}
                onCloseZoom={() => setZoomOpen(false)}
                onCloseSizeGuide={() => setSizeGuideOpen(false)}
            />
        </>
    );
}