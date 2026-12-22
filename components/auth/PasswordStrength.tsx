"use client";

interface PasswordStrengthProps {
    password: string;
}

export function getPasswordStrength(password: string) {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    return score;
}

export default function PasswordStrength({
    password,
}: PasswordStrengthProps) {
    if (!password) return null;

    const score = getPasswordStrength(password);

    const label =
        score <= 2
            ? "Weak"
            : score <= 3
                ? "Fair"
                : score <= 4
                    ? "Good"
                    : "Strong";

    return (
        <div className="mt-3">

            <div className="flex gap-1.5">

                {Array.from({ length: 5 }).map((_, index) => (
                    <div
                        key={index}
                        className={`h-1 flex-1 transition-colors duration-300 ${
                            index < score
                                ? score <= 2
                                    ? "bg-red-400"
                                    : score <= 3
                                        ? "bg-amber-400"
                                        : "bg-black"
                                : "bg-neutral-200"
                        }`}
                    />
                ))}

            </div>

            <div className="mt-2 flex justify-between">

                <span className="text-[9px] text-neutral-400">
                    Password strength
                </span>

                <span className="text-[9px] font-semibold text-neutral-600">
                    {label}
                </span>

            </div>

        </div>
    );
}