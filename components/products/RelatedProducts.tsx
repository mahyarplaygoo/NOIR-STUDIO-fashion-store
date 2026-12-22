import Image from "next/image";
import Link from "next/link";

import { ArrowUpRight } from "lucide-react";

import type { Product } from "@/types/product";

import { products, formatPrice } from "@/data/products";

interface RelatedProductsProps {
    product: Product;
}

export default function RelatedProducts({
    product,
}: RelatedProductsProps) {
    const relatedProducts = products
        .filter(
            (item) =>
                item.id !== product.id &&
                (
                    item.category === product.category ||
                    item.gender === product.gender ||
                    item.gender === "Unisex"
                ) &&
                item.stock > 0
        )
        .slice(0, 4);

    if (relatedProducts.length === 0) {
        return null;
    }

    return (
        <section className="mx-auto max-w-[1600px] px-5 py-20 sm:px-10 lg:px-20 lg:py-28">

            <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                <div>
                    <span className="text-[9px] uppercase tracking-[0.3em] text-neutral-400">
                        COMPLETE YOUR LOOK
                    </span>

                    <h2 className="mt-4 text-4xl font-light tracking-[-0.04em] sm:text-5xl">
                        You May Also Like
                    </h2>
                </div>

                <Link
                    href="/shop"
                    className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-neutral-500 transition-colors hover:text-black"
                >
                    View All

                    <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                </Link>
            </div>

            <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
                {relatedProducts.map((item) => (
                    <Link
                        key={item.id}
                        href={`/product/${item.slug}`}
                        className="group block"
                    >
                        <div className="relative aspect-[3/4] overflow-hidden bg-[#F5F5F5]">
                            <Image
                                src={item.thumbnail || item.images[0]}
                                alt={item.name}
                                fill
                                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                            />

                            {item.isNew && (
                                <span className="absolute left-3 top-3 bg-white px-3 py-2 text-[8px] uppercase tracking-widest">
                                    New
                                </span>
                            )}

                            <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-white opacity-0 transition-all duration-300 group-hover:opacity-100">
                                <ArrowUpRight size={15} />
                            </div>
                        </div>

                        <div className="mt-4">
                            <p className="text-[9px] uppercase tracking-[0.15em] text-neutral-400">
                                {item.category}
                            </p>

                            <h3 className="mt-2 truncate text-sm font-medium">
                                {item.name}
                            </h3>

                            <p className="mt-2 text-xs text-neutral-600">
                                {formatPrice(item.price)}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}