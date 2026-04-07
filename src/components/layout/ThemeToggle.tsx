"use client";

import { useTheme, Theme } from "@/context/ThemeContext";

const themeOptions: { value: Theme; label: string; icon: string }[] = [
    { value: "light", label: "Light", icon: "☀️" },
    { value: "dark", label: "Dark", icon: "🌙" },
    { value: "system", label: "Auto", icon: "💻" },
];

export default function ThemeToggle() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="flex items-center gap-1 rounded-lg bg-zinc-100 p-1 dark:bg-zinc-800">
            {themeOptions.map((option) => (
                <button
                    key={option.value}
                    onClick={() => setTheme(option.value)}
                    className={`flex items-center gap-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors ${theme === option.value
                            ? "bg-white text-zinc-900 shadow-sm dark:bg-zinc-700 dark:text-zinc-100"
                            : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                        }`}
                    title={option.label}
                    aria-label={`Switch to ${option.label} theme`}
                >
                    <span>{option.icon}</span>
                    <span className="hidden sm:inline">{option.label}</span>
                </button>
            ))}
        </div>
    );
}
