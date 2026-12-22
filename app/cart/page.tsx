import type { Metadata } from "next";
import CartPageClient from "@/components/cart/CartPageClient";

export const metadata: Metadata = {
    title: "Shopping Bag | NOIR",
    description:
        "Your selected NOIR pieces. Review your shopping bag and continue to checkout.",
};

export default function CartPage() {
    return <CartPageClient />;
}