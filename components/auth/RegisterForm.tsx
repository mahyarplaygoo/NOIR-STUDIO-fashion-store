"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    Eye,
    EyeOff,
    Mail,
} from "lucide-react";

import AuthInput from "./AuthInput";
import PasswordStrength, {
    getPasswordStrength,
} from "./PasswordStrength";

interface FormErrors {
    firstName?: string;
    lastName?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    terms?: string;
}

export default function RegisterForm() {
    const shouldReduceMotion = useReducedMotion();

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const updateField = (field: keyof typeof form, value: string) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: undefined,
        }));

        setMessage("");
    };

    const validate = () => {
        const nextErrors: FormErrors = {};

        if (!form.firstName.trim()) {
            nextErrors.firstName = "First name is required.";
        }

        if (!form.lastName.trim()) {
            nextErrors.lastName = "Last name is required.";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            nextErrors.email = "Please enter a valid email address.";
        }

        if (form.password.length < 8) {
            nextErrors.password = "Password must contain at least 8 characters.";
        } else if (getPasswordStrength(form.password) < 3) {
            nextErrors.password = "Please choose a stronger password.";
        }

        if (form.confirmPassword !== form.password) {
            nextErrors.confirmPassword = "Passwords do not match.";
        }

        if (!acceptedTerms) {
            nextErrors.terms = "Please accept the terms to continue.";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setMessage("");

        if (!validate()) return;

        setLoading(true);

        // UI preview only. Connect this form to your registration API later.
        await new Promise((resolve) => setTimeout(resolve, 900));

        setLoading(false);
        setMessage("The form is valid. Registration API is not connected yet.");
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-7" noValidate>

            {/* Name */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <AuthInput
                    name="firstName"
                    label="First name"
                    placeholder="John"
                    value={form.firstName}
                    onChange={(value) => updateField("firstName", value)}
                    error={errors.firstName}
                    autoComplete="given-name"
                />

                <AuthInput
                    name="lastName"
                    label="Last name"
                    placeholder="Doe"
                    value={form.lastName}
                    onChange={(value) => updateField("lastName", value)}
                    error={errors.lastName}
                    autoComplete="family-name"
                />

            </div>

            {/* Email */}
            <AuthInput
                name="email"
                label="Email address"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={(value) => updateField("email", value)}
                error={errors.email}
                icon={<Mail size={17} />}
                autoComplete="email"
            />

            {/* Password */}
            <div>

                <label
                    htmlFor="password"
                    className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.17em] text-neutral-700"
                >
                    Password
                </label>

                <div className={`group relative flex h-14 items-center border transition-colors duration-200 ${
                    errors.password
                        ? "border-red-400"
                        : "border-neutral-200 focus-within:border-black"
                }`}>

                    <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={form.password}
                        onChange={(event) =>
                            updateField("password", event.target.value)
                        }
                        placeholder="Create a strong password"
                        className="h-full w-full bg-transparent px-5 text-sm text-black outline-none placeholder:text-neutral-400"
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((value) => !value)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="mr-5 text-neutral-400 transition-colors hover:text-black"
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>

                </div>

                {errors.password && (
                    <p className="mt-2 text-xs text-red-500">
                        {errors.password}
                    </p>
                )}

                <PasswordStrength password={form.password} />

            </div>

            {/* Confirm Password */}
            <div>

                <label
                    htmlFor="confirmPassword"
                    className="mb-3 block text-[11px] font-semibold uppercase tracking-[0.17em] text-neutral-700"
                >
                    Confirm password
                </label>

                <div className={`flex h-14 items-center border transition-colors duration-200 ${
                    errors.confirmPassword
                        ? "border-red-400"
                        : "border-neutral-200 focus-within:border-black"
                }`}>

                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={form.confirmPassword}
                        onChange={(event) =>
                            updateField("confirmPassword", event.target.value)
                        }
                        placeholder="Repeat your password"
                        className="h-full w-full bg-transparent px-5 text-sm text-black outline-none placeholder:text-neutral-400"
                    />

                    <button
                        type="button"
                        onClick={() =>
                            setShowConfirmPassword((value) => !value)
                        }
                        aria-label={
                            showConfirmPassword
                                ? "Hide password"
                                : "Show password"
                        }
                        className="mr-5 text-neutral-400 transition-colors hover:text-black"
                    >
                        {showConfirmPassword
                            ? <EyeOff size={18} />
                            : <Eye size={18} />}
                    </button>

                </div>

                {errors.confirmPassword && (
                    <p className="mt-2 text-xs text-red-500">
                        {errors.confirmPassword}
                    </p>
                )}

            </div>

            {/* Terms */}
            <div>

                <label className="flex cursor-pointer items-start gap-3">

                    <input
                        type="checkbox"
                        checked={acceptedTerms}
                        onChange={(event) => {
                            setAcceptedTerms(event.target.checked);
                            setErrors((previous) => ({
                                ...previous,
                                terms: undefined,
                            }));
                        }}
                        className="mt-1 h-4 w-4 shrink-0 accent-black"
                    />

                    <span className="text-xs leading-6 text-neutral-600">
                        I agree to the{" "}
                        <a
                            href="/terms"
                            className="font-medium text-black underline underline-offset-2"
                        >
                            Terms & Conditions
                        </a>{" "}
                        and{" "}
                        <a
                            href="/privacy"
                            className="font-medium text-black underline underline-offset-2"
                        >
                            Privacy Policy
                        </a>.
                    </span>

                </label>

                {errors.terms && (
                    <p className="mt-2 text-xs text-red-500">
                        {errors.terms}
                    </p>
                )}

            </div>

            {/* Submit */}
            <motion.button
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
                disabled={loading}
                type="submit"
                className="group flex h-16 w-full items-center justify-between bg-black px-7 text-white transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
            >

                <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    {loading ? "Creating account..." : "Create account"}
                </span>

                {loading ? (
                    <span className="h-5 w-5 animate-spin rounded-full border border-white/30 border-t-white" />
                ) : (
                    <ArrowRight
                        size={19}
                        className="transition-transform group-hover:translate-x-1"
                    />
                )}

            </motion.button>

            {/* Feedback */}
            <AnimatePresence mode="wait">

                {message && (
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="border border-neutral-200 bg-neutral-50 p-5 text-xs leading-6 text-neutral-600"
                    >
                        {message}
                    </motion.div>
                )}

            </AnimatePresence>

        </form>
    );
}