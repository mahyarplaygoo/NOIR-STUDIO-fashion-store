"use client";

import { motion } from "framer-motion";
import { Mail, UserRound } from "lucide-react";

export interface CheckoutFormData {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    country: string;
    city: string;
    address: string;
    apartment: string;
    postalCode: string;
    delivery: "standard" | "express";
    payment: "card" | "paypal";
    cardName: string;
    cardNumber: string;
    expiry: string;
    cvv: string;
    notes: string;
}

interface CheckoutContactProps {
    data?: CheckoutFormData;
    onChange?: (field: keyof CheckoutFormData, value: string) => void;
}

const emptyForm: CheckoutFormData = {
    email: "",
    firstName: "",
    lastName: "",
    phone: "",
    country: "",
    city: "",
    address: "",
    apartment: "",
    postalCode: "",
    delivery: "standard",
    payment: "card",
    cardName: "",
    cardNumber: "",
    expiry: "",
    cvv: "",
    notes: "",
};

export default function CheckoutContact({
    data,
    onChange,
}: CheckoutContactProps) {
    const formData = data ?? emptyForm;

    const handleChange = (
        field: keyof CheckoutFormData,
        value: string
    ) => {
        onChange?.(field, value);
    };

    const inputClass =
        "h-13 w-full border border-neutral-200 bg-white px-4 text-sm text-black outline-none transition-all duration-300 placeholder:text-neutral-400 focus:border-black";

    const labelClass =
        "mb-2.5 block text-[11px] font-semibold uppercase tracking-[0.13em] text-neutral-600";

    const sectionTitleClass =
        "text-lg font-semibold tracking-tight";

    const descriptionClass =
        "mt-1.5 text-xs text-neutral-500";

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-12"
        >
            {/* Contact */}
            <div>
                <div className="mb-7 flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center bg-neutral-100">
                        <Mail size={18} />
                    </div>

                    <div>
                        <h2 className={sectionTitleClass}>
                            Contact information
                        </h2>

                        <p className={descriptionClass}>
                            Where can we reach you?
                        </p>
                    </div>
                </div>

                <div>
                    <label className={labelClass}>
                        Email address
                    </label>

                    <input
                        type="email"
                        required
                        autoComplete="email"
                        value={formData.email}
                        onChange={(e) =>
                            handleChange("email", e.target.value)
                        }
                        placeholder="you@example.com"
                        className={inputClass}
                    />
                </div>
            </div>

            {/* Personal Information */}
            <div>
                <div className="mb-7 flex items-center gap-3.5">
                    <div className="flex h-11 w-11 items-center justify-center bg-neutral-100">
                        <UserRound size={18} />
                    </div>

                    <div>
                        <h2 className={sectionTitleClass}>
                            Personal details
                        </h2>

                        <p className={descriptionClass}>
                            Tell us who is receiving this order.
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label className={labelClass}>
                            First name
                        </label>

                        <input
                            required
                            autoComplete="given-name"
                            value={formData.firstName}
                            onChange={(e) =>
                                handleChange("firstName", e.target.value)
                            }
                            placeholder="First name"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>
                            Last name
                        </label>

                        <input
                            required
                            autoComplete="family-name"
                            value={formData.lastName}
                            onChange={(e) =>
                                handleChange("lastName", e.target.value)
                            }
                            placeholder="Last name"
                            className={inputClass}
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className={labelClass}>
                            Phone number
                        </label>

                        <input
                            type="tel"
                            required
                            autoComplete="tel"
                            value={formData.phone}
                            onChange={(e) =>
                                handleChange("phone", e.target.value)
                            }
                            placeholder="+1 000 000 0000"
                            className={inputClass}
                        />
                    </div>
                </div>
            </div>

            {/* Shipping Address */}
            <div>
                <div className="mb-7">
                    <h2 className={sectionTitleClass}>
                        Shipping address
                    </h2>

                    <p className={descriptionClass}>
                        Where should we deliver your order?
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                        <label className={labelClass}>
                            Country / Region
                        </label>

                        <select
                            required
                            autoComplete="country-name"
                            value={formData.country}
                            onChange={(e) =>
                                handleChange("country", e.target.value)
                            }
                            className={inputClass}
                        >
                            <option value="">Select your country</option>
                            <option value="Germany">Germany</option>
                            <option value="United States">United States</option>
                            <option value="United Kingdom">United Kingdom</option>
                            <option value="France">France</option>
                            <option value="Finland">Finland</option>
                            <option value="Netherlands">Netherlands</option>
                            <option value="Canada">Canada</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div>
                        <label className={labelClass}>City</label>

                        <input
                            required
                            autoComplete="address-level2"
                            value={formData.city}
                            onChange={(e) =>
                                handleChange("city", e.target.value)
                            }
                            placeholder="City"
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>
                            Postal code
                        </label>

                        <input
                            required
                            autoComplete="postal-code"
                            value={formData.postalCode}
                            onChange={(e) =>
                                handleChange("postalCode", e.target.value)
                            }
                            placeholder="Postal code"
                            className={inputClass}
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className={labelClass}>
                            Street address
                        </label>

                        <input
                            required
                            autoComplete="street-address"
                            value={formData.address}
                            onChange={(e) =>
                                handleChange("address", e.target.value)
                            }
                            placeholder="House number and street name"
                            className={inputClass}
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <label className={labelClass}>
                            Apartment, suite, etc.{" "}
                            <span className="font-normal normal-case tracking-normal text-neutral-400">
                                (Optional)
                            </span>
                        </label>

                        <input
                            autoComplete="address-line2"
                            value={formData.apartment}
                            onChange={(e) =>
                                handleChange("apartment", e.target.value)
                            }
                            placeholder="Apartment, suite, unit..."
                            className={inputClass}
                        />
                    </div>
                </div>
            </div>

            {/* Notes */}
            <div>
                <label className={labelClass}>
                    Order notes (Optional)
                </label>

                <textarea
                    rows={4}
                    value={formData.notes}
                    onChange={(e) =>
                        handleChange("notes", e.target.value)
                    }
                    placeholder="Any special instructions for your delivery?"
                    className="w-full resize-none border border-neutral-200 p-4 text-sm leading-6 text-black outline-none transition-colors placeholder:text-neutral-400 focus:border-black"
                />
            </div>
        </motion.section>
    );
}