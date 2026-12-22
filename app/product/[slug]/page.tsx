
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getProductBySlug } from "@/data/products";

import ProductPageClient from "@/components/products/ProductPageClient";
import RelatedProducts from "@/components/products/RelatedProducts";
import ProductReviews from "@/components/products/ProductReviews";

interface ProductPageProps {
    params: Promise<{
        slug: string;
    }>;
}

function ProductLoading() {
    return (
        <main className="min-h-screen bg-white text-black">
            <div className="mx-auto max-w-7xl px-6 py-16">
                <div className="grid gap-12 lg:grid-cols-2">
                    <div className="aspect-[4/5] animate-pulse bg-neutral-100" />

                    <div className="space-y-6 py-8">
                        <div className="h-4 w-28 animate-pulse bg-neutral-100" />
                        <div className="h-10 w-3/4 animate-pulse bg-neutral-100" />
                        <div className="h-5 w-32 animate-pulse bg-neutral-100" />
                        <div className="h-24 animate-pulse bg-neutral-100" />
                        <div className="h-12 w-full animate-pulse bg-neutral-100" />
                        <div className="h-12 w-full animate-pulse bg-neutral-100" />
                    </div>
                </div>
            </div>
        </main>
    );
}

async function ProductContent({ params }: ProductPageProps) {
    const { slug } = await params;

    const product = getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white text-black">
            <ProductPageClient product={product} />

            <RelatedProducts product={product} />

            <ProductReviews product={product} />
        </main>
    );
}

export default function ProductPage({ params }: ProductPageProps) {
    return (
        <Suspense fallback={<ProductLoading />}>
            <ProductContent params={params} />
        </Suspense>
    );
}
