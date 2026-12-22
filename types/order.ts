import type { Product } from "@/types/product";

export type OrderStatus =
    | "pending"
    | "processing"
    | "shipped"
    | "delivered"
    | "cancelled";

export type PaymentStatus = "paid" | "unpaid" | "refunded";

export type PaymentMethod =
    | "credit_card"
    | "paypal"
    | "cash_on_delivery";

export interface OrderItem {
    productId: number;
    price: number;
    quantity: number;
    size: string;
    color: string;
}

export interface OrderProduct extends OrderItem {
    product: Product;
}

export interface ShippingAddress {
    fullName: string;
    email: string;
    phone: string;
    country: string;
    city: string;
    address: string;
    postalCode: string;
}

export interface Order {
    id: number;
    orderNumber: string;

    customer: {
        id: number;
        name: string;
        email: string;
    };

    items: OrderItem[];

    subtotal: number;
    shipping: number;
    discount: number;
    total: number;

    status: OrderStatus;
    paymentStatus: PaymentStatus;
    paymentMethod: PaymentMethod;

    shippingAddress: ShippingAddress;

    trackingNumber: string | null;
    createdAt: string;
    updatedAt: string;
    estimatedDelivery: string | null;
}