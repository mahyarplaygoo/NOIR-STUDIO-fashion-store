"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface AuthInputProps {
    label: string;
    type?: string;
    placeholder?: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    icon?: ReactNode;
    name: string;
    autoComplete?: string;
}

export default function AuthInput({
    label,
    type = "text",
    placeholder,
    value,
    onChange,
    error,
    icon,
    name,
    autoComplete,
}: AuthInputProps) {
    const shouldReduceMotion = useReducedMotion();

    return (
        <div className="w-full">

            <label
                htmlFor={name}
                className="mb-2.5 block text-[9px] font-semibold uppercase tracking-[0.17em] text-neutral-600"
            >
                {label}
            </label>

            <div
                className={`group relative flex h-13 items-center border transition-colors duration-200 ${
                    error
                        ? "border-red-400"
                        : "border-neutral-200 focus-within:border-black"
                }`}
            >
                <input
                    id={name}
                    name={name}
                    type={type}
                    autoComplete={autoComplete}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                    className="h-full w-full bg-transparent px-4 text-xs text-black outline-none placeholder:text-neutral-300"
                />

                {icon && (
                    <div className="mr-4 flex shrink-0 items-center text-neutral-400">
                        {icon}
                    </div>
                )}

                <motion.div
                    initial={false}
                    animate={{ scaleX: error ? 1 : 0 }}
                    transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
                    className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-red-400"
                />

            </div>

            {error && (
                <p className="mt-2 text-[10px] text-red-500">
                    {error}
                </p>
            )}

        </div>
    );
}