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

export default async function ProductPage({
    params,
}: ProductPageProps) {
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