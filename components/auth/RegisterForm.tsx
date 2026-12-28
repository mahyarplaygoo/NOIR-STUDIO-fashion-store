"use client";

import { useState } from "react";
import {
    AnimatePresence,
    motion,
    useReducedMotion,
} from "framer-motion";

import {
    ArrowRight,
    Eye,
    EyeOff,
    Mail,
    Check,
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

const fieldVariants = {
    hidden: {
        opacity: 0,
        y: 18,
    },
    visible: {
        opacity: 1,
        y: 0,
    },
};

const errorVariants = {
    hidden: {
        opacity: 0,
        height: 0,
        y: -5,
    },
    visible: {
        opacity: 1,
        height: "auto",
        y: 0,
    },
    exit: {
        opacity: 0,
        height: 0,
        y: -5,
    },
};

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
            nextErrors.password =
                "Password must contain at least 8 characters.";
        } else if (getPasswordStrength(form.password) < 3) {
            nextErrors.password =
                "Please choose a stronger password.";
        }

        if (form.confirmPassword !== form.password) {
            nextErrors.confirmPassword =
                "Passwords do not match.";
        }

        if (!acceptedTerms) {
            nextErrors.terms =
                "Please accept the terms to continue.";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();
        setMessage("");

        if (!validate()) return;

        setLoading(true);

        await new Promise((resolve) => setTimeout(resolve, 900));

        setLoading(false);

        setMessage(
            "The form is valid. Registration API is not connected yet."
        );
    };

    const animation = shouldReduceMotion
        ? {}
        : {
            initial: "hidden",
            animate: "visible",
            variants: {
                hidden: {},
                visible: {
                    transition: {
                        staggerChildren: 0.075,
                    },
                },
            },
        };

    return (
        <motion.form
            onSubmit={handleSubmit}
            noValidate
            className="w-full space-y-6 sm:space-y-7"
            {...animation}
        >
            {/* Name */}
            <motion.div
                variants={fieldVariants}
                className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4"
            >
                <AuthInput
                    name="firstName"
                    label="First name"
                    placeholder="John"
                    value={form.firstName}
                    onChange={(value) =>
                        updateField("firstName", value)
                    }
                    error={errors.firstName}
                    autoComplete="given-name"
                />

                <AuthInput
                    name="lastName"
                    label="Last name"
                    placeholder="Doe"
                    value={form.lastName}
                    onChange={(value) =>
                        updateField("lastName", value)
                    }
                    error={errors.lastName}
                    autoComplete="family-name"
                />
            </motion.div>

            {/* Email */}
            <motion.div variants={fieldVariants}>
                <AuthInput
                    name="email"
                    label="Email address"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(value) =>
                        updateField("email", value)
                    }
                    error={errors.email}
                    icon={<Mail size={17} />}
                    autoComplete="email"
                />
            </motion.div>

            {/* Password */}
            <motion.div
                variants={fieldVariants}
                className="min-w-0"
            >
                <label
                    htmlFor="password"
                    className="mb-3 block text-[11px] font-bold uppercase tracking-[0.17em] text-black"
                >
                    Password
                </label>

                <div
                    className={`group relative flex h-14 w-full items-center overflow-hidden border bg-white transition-all duration-300 sm:h-[58px] ${
                        errors.password
                            ? "border-red-500 shadow-[0_0_0_3px_rgba(239,68,68,0.07)]"
                            : "border-neutral-300 hover:border-neutral-500 focus-within:border-black focus-within:shadow-[0_0_0_3px_rgba(0,0,0,0.06)]"
                    }`}
                >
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
                        className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm font-medium text-black outline-none placeholder:text-neutral-400 sm:px-5"
                    />

                    <motion.button
                        type="button"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.85 }}
                        onClick={() =>
                            setShowPassword((value) => !value)
                        }
                        aria-label={
                            showPassword ? "Hide password" : "Show password"
                        }
                        className="mr-4 flex h-10 w-10 shrink-0 items-center justify-center text-neutral-500 transition-colors hover:text-black sm:mr-3"
                    >
                        <AnimatePresence mode="wait" initial={false}>
                            <motion.span
                                key={showPassword ? "visible" : "hidden"}
                                initial={shouldReduceMotion ? false : { opacity: 0, rotate: -25, scale: 0.7 }}
                                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                                exit={shouldReduceMotion ? undefined : { opacity: 0, rotate: 25, scale: 0.7 }}
                                transition={{ duration: 0.15 }}
                            >
                                {showPassword
                                    ? <EyeOff size={19} />
                                    : <Eye size={19} />}
                            </motion.span>
                        </AnimatePresence>
                    </motion.button>
                </div>

                <AnimatePresence>
                    {errors.password && (
                        <motion.p
                            variants={errorVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="overflow-hidden text-xs font-medium text-red-600"
                        >
                            <span className="block pt-2">
                                {errors.password}
                            </span>
                        </motion.p>
                    )}
                </AnimatePresence>

                <div className="mt-3">
                    <PasswordStrength password={form.password} />
                </div>
            </motion.div>

            {/* Confirm Password */}
            <motion.div
                variants={fieldVariants}
                className="min-w-0"
            >
                <label
                    htmlFor="confirmPassword"
                    className="mb-3 block text-[11px] font-bold uppercase tracking-[0.17em] text-black"
                >
                    Confirm password
                </label>

                <div
                    className={`flex h-14 w-full items-center overflow-hidden border bg-white transition-all duration-300 sm:h-[58px] ${
                        errors.confirmPassword
                            ? "border-red-500 shadow-[0_0_0_3px_rgba(239,68,68,0.07)]"
                            : "border-neutral-300 hover:border-neutral-500 focus-within:border-black focus-within:shadow-[0_0_0_3px_rgba(0,0,0,0.06)]"
                    }`}
                >
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type={
                            showConfirmPassword ? "text" : "password"
                        }
                        autoComplete="new-password"
                        value={form.confirmPassword}
                        onChange={(event) =>
                            updateField(
                                "confirmPassword",
                                event.target.value
                            )
                        }
                        placeholder="Repeat your password"
                        className="h-full min-w-0 flex-1 bg-transparent px-4 text-sm font-medium text-black outline-none placeholder:text-neutral-400 sm:px-5"
                    />

                    <motion.button
                        type="button"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.85 }}
                        onClick={() =>
                            setShowConfirmPassword((value) => !value)
                        }
                        aria-label={
                            showConfirmPassword
                                ? "Hide password"
                                : "Show password"
                        }
                        className="mr-4 flex h-10 w-10 shrink-0 items-center justify-center text-neutral-500 transition-colors hover:text-black sm:mr-3"
                    >
                        {showConfirmPassword
                            ? <EyeOff size={19} />
                            : <Eye size={19} />}
                    </motion.button>
                </div>

                <AnimatePresence>
                    {errors.confirmPassword && (
                        <motion.p
                            variants={errorVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="overflow-hidden text-xs font-medium text-red-600"
                        >
                            <span className="block pt-2">
                                {errors.confirmPassword}
                            </span>
                        </motion.p>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Terms */}
            <motion.div variants={fieldVariants}>
                <label className="group flex cursor-pointer items-start gap-3">
                    <span className="relative mt-0.5 flex shrink-0">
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
                            className="peer h-[18px] w-[18px] cursor-pointer appearance-none border border-neutral-400 bg-white transition-all duration-200 checked:border-black checked:bg-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                        />

                        <Check
                            size={13}
                            strokeWidth={3}
                            className="pointer-events-none absolute left-0.5 top-0.5 scale-0 text-white transition-transform duration-200 peer-checked:scale-100"
                        />
                    </span>

                    <span className="text-[11px] leading-6 text-neutral-700 transition-colors group-hover:text-black sm:text-xs">
                        I agree to the{" "}
                        <a
                            href="/terms"
                            className="font-bold text-black underline decoration-neutral-400 underline-offset-4 transition-colors hover:decoration-black"
                        >
                            Terms & Conditions
                        </a>{" "}
                        and{" "}
                        <a
                            href="/privacy"
                            className="font-bold text-black underline decoration-neutral-400 underline-offset-4 transition-colors hover:decoration-black"
                        >
                            Privacy Policy
                        </a>.
                    </span>
                </label>

                <AnimatePresence>
                    {errors.terms && (
                        <motion.p
                            variants={errorVariants}
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                            className="overflow-hidden text-xs font-medium text-red-600"
                        >
                            <span className="block pt-2">
                                {errors.terms}
                            </span>
                        </motion.p>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Submit */}
            <motion.div variants={fieldVariants}>
                <motion.button
                    whileHover={
                        shouldReduceMotion || loading
                            ? undefined
                            : { y: -3 }
                    }
                    whileTap={
                        shouldReduceMotion || loading
                            ? undefined
                            : { scale: 0.985 }
                    }
                    disabled={loading}
                    type="submit"
                    className="group relative flex h-14 w-full items-center justify-between overflow-hidden bg-black px-5 text-white shadow-[0_5px_15px_rgba(0,0,0,0.12)] transition-all duration-300 hover:bg-neutral-900 hover:shadow-[0_10px_30px_rgba(0,0,0,0.2)] disabled:cursor-not-allowed disabled:opacity-60 sm:h-16 sm:px-7"
                >
                    <span className="relative z-10 text-[10px] font-bold uppercase tracking-[0.18em] sm:text-[11px] sm:tracking-[0.2em]">
                        {loading
                            ? "Creating account..."
                            : "Create account"}
                    </span>

                    <AnimatePresence mode="wait">
                        {loading ? (
                            <motion.span
                                key="loading"
                                initial={{ opacity: 0, scale: 0.7 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-white/30 border-t-white"
                            />
                        ) : (
                            <motion.span
                                key="arrow"
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 8 }}
                                className="relative z-10 flex items-center"
                            >
                                <ArrowRight
                                    size={19}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </motion.span>
                        )}
                    </AnimatePresence>

                    <span className="absolute inset-0 -translate-x-full bg-white/10 transition-transform duration-700 group-hover:translate-x-full" />
                </motion.button>
            </motion.div>

            {/* Feedback */}
            <AnimatePresence mode="wait">
                {message && (
                    <motion.div
                        key="feedback"
                        initial={
                            shouldReduceMotion
                                ? false
                                : { opacity: 0, y: 12, scale: 0.98 }
                        }
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="border border-neutral-300 bg-neutral-100 p-4 text-xs font-medium leading-6 text-neutral-800 sm:p-5"
                    >
                        {message}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.form>
    );
}