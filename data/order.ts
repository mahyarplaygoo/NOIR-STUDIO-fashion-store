import type { Order } from "@/types/order";
import { products } from "@/data/products";

export const orders: Order[] = [
    {
        id: 1,
        orderNumber: "NR-2026-001",

        customer: {
            id: 1,
            name: "Alex Morgan",
            email: "alex@example.com",
        },

        items: [
            {
                productId: 1,
                price: 45,
                quantity: 1,
                size: "M",
                color: "Black",
            },
            {
                productId: 2,
                price: 120,
                quantity: 1,
                size: "L",
                color: "Charcoal",
            },
        ],

        subtotal: 210,
        shipping: 10,
        discount: 20,
        total: 200,

        status: "delivered",
        paymentStatus: "paid",
        paymentMethod: "credit_card",

        shippingAddress: {
            fullName: "Alex Morgan",
            email: "alex@example.com",
            phone: "+1 202 555 0145",
            country: "United States",
            city: "New York",
            address: "123 Madison Avenue",
            postalCode: "10016",
        },

        trackingNumber: "NRTRACK001",
        createdAt: "2026-12-10T10:30:00Z",
        updatedAt: "2026-12-15T14:20:00Z",
        estimatedDelivery: "2026-12-15",
    },

    {
        id: 2,
        orderNumber: "NR-2026-002",

        customer: {
            id: 2,
            name: "Sophia Williams",
            email: "sophia@example.com",
        },

        items: [
            {
                productId: 3,
                price: 189,
                quantity: 1,
                size: "M",
                color: "Beige",
            },
        ],

        subtotal: 189,
        shipping: 0,
        discount: 0,
        total: 189,

        status: "shipped",
        paymentStatus: "paid",
        paymentMethod: "paypal",

        shippingAddress: {
            fullName: "Sophia Williams",
            email: "sophia@example.com",
            phone: "+1 202 555 0182",
            country: "United States",
            city: "Los Angeles",
            address: "456 Sunset Boulevard",
            postalCode: "90028",
        },

        trackingNumber: "NRTRACK002",
        createdAt: "2026-12-12T09:15:00Z",
        updatedAt: "2026-12-17T11:00:00Z",
        estimatedDelivery: "2026-12-24",
    },

    {
        id: 3,
        orderNumber: "NR-2026-003",

        customer: {
            id: 3,
            name: "Daniel Carter",
            email: "daniel@example.com",
        },

        items: [
            {
                productId: 4,
                price: 85,
                quantity: 1,
                size: "XL",
                color: "White",
            },
            {
                productId: 5,
                price: 95,
                quantity: 1,
                size: "L",
                color: "Black",
            },
        ],

        subtotal: 180,
        shipping: 10,
        discount: 0,
        total: 190,

        status: "processing",
        paymentStatus: "paid",
        paymentMethod: "credit_card",

        shippingAddress: {
            fullName: "Daniel Carter",
            email: "daniel@example.com",
            phone: "+1 202 555 0194",
            country: "United States",
            city: "Chicago",
            address: "789 Michigan Avenue",
            postalCode: "60611",
        },

        trackingNumber: null,
        createdAt: "2026-12-18T13:45:00Z",
        updatedAt: "2026-12-19T08:30:00Z",
        estimatedDelivery: "2026-12-27",
    },

    {
        id: 4,
        orderNumber: "NR-2026-004",

        customer: {
            id: 4,
            name: "Emma Johnson",
            email: "emma@example.com",
        },

        items: [
            {
                productId: 6,
                price: 249,
                quantity: 1,
                size: "S",
                color: "Black",
            },
        ],

        subtotal: 249,
        shipping: 15,
        discount: 25,
        total: 239,

        status: "pending",
        paymentStatus: "unpaid",
        paymentMethod: "cash_on_delivery",

        shippingAddress: {
            fullName: "Emma Johnson",
            email: "emma@example.com",
            phone: "+1 202 555 0123",
            country: "United States",
            city: "Miami",
            address: "321 Ocean Drive",
            postalCode: "33139",
        },

        trackingNumber: null,
        createdAt: "2026-12-20T16:20:00Z",
        updatedAt: "2026-12-20T16:20:00Z",
        estimatedDelivery: null,
    },

    {
        id: 5,
        orderNumber: "NR-2026-005",

        customer: {
            id: 5,
            name: "Oliver Smith",
            email: "oliver@example.com",
        },

        items: [
            {
                productId: 7,
                price: 110,
                quantity: 1,
                size: "L",
                color: "Gray",
            },
        ],

        subtotal: 110,
        shipping: 10,
        discount: 0,
        total: 120,

        status: "cancelled",
        paymentStatus: "refunded",
        paymentMethod: "credit_card",

        shippingAddress: {
            fullName: "Oliver Smith",
            email: "oliver@example.com",
            phone: "+1 202 555 0167",
            country: "United States",
            city: "Boston",
            address: "555 Newbury Street",
            postalCode: "02116",
        },

        trackingNumber: null,
        createdAt: "2026-12-08T12:00:00Z",
        updatedAt: "2026-12-09T15:30:00Z",
        estimatedDelivery: null,
    },
];

// Find order by ID
export const getOrderById = (id: number) =>
    orders.find((order) => order.id === id);

// Find order by order number
export const getOrderByNumber = (orderNumber: string) =>
    orders.find((order) => order.orderNumber === orderNumber);

// Get orders by customer
export const getOrdersByCustomer = (customerId: number) =>
    orders.filter((order) => order.customer.id === customerId);

// Get orders by status
export const getOrdersByStatus = (status: Order["status"]) =>
    orders.filter((order) => order.status === status);

// Get products belonging to an order
export const getOrderProducts = (orderId: number) => {
    const order = getOrderById(orderId);

    if (!order) return [];

    return order.items.flatMap((item) => {
        const product = products.find(
            (product) => product.id === item.productId
        );

        if (!product) return [];

        return [
            {
                ...item,
                product,
            },
        ];
    });
};

// Get all orders with their product details
export const ordersWithProducts = orders.map((order) => ({
    ...order,
    items: getOrderProducts(order.id),
}));