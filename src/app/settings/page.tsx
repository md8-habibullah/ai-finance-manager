"use client";

import { useTheme, Theme } from "@/context/ThemeContext";
import { useFinance } from "@/context/FinanceContext";
import { CURRENCIES } from "@/utils/constants";
import { useState } from "react";

const themeOptions: { value: Theme; label: string; description: string; icon: string }[] = [
    { value: "light", label: "Light", description: "Always use light theme", icon: "☀️" },
    { value: "dark", label: "Dark", description: "Always use dark theme", icon: "🌙" },
    { value: "system", label: "System", description: "Follow system preference", icon: "💻" },
];

export default function SettingsPage() {
    const { theme, setTheme } = useTheme();
    const { settings, updateSettings } = useFinance();
    const [showConfirmClear, setShowConfirmClear] = useState(false);

    const handleClearData = () => {
        localStorage.clear();
        window.location.reload();
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Settings</h1>

            {/* Theme Settings */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Appearance</h2>
                <div className="space-y-3">
                    {themeOptions.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => setTheme(option.value)}
                            className={`flex w-full items-center gap-4 rounded-lg border p-4 transition-colors ${theme === option.value
                                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                                    : "border-zinc-200 hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
                                }`}
                        >
                            <span className="text-2xl">{option.icon}</span>
                            <div className="flex-1 text-left">
                                <p className="font-medium text-zinc-900 dark:text-zinc-100">{option.label}</p>
                                <p className="text-sm text-zinc-500 dark:text-zinc-400">{option.description}</p>
                            </div>
                            {theme === option.value && (
                                <span className="text-blue-600 dark:text-blue-400">✓</span>
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Currency Settings */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Currency</h2>
                <select
                    value={settings.currency}
                    onChange={(e) => updateSettings({ currency: e.target.value })}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                >
                    {CURRENCIES.map((c) => (
                        <option key={c.code} value={c.code}>
                            {c.symbol} {c.code} - {c.name}
                        </option>
                    ))}
                </select>
            </div>

            {/* Data Management */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Data Management</h2>
                <div className="space-y-3">
                    <button
                        onClick={() => setShowConfirmClear(true)}
                        className="w-full rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-left text-red-700 hover:bg-red-100 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30"
                    >
                        <p className="font-medium">Clear All Data</p>
                        <p className="text-sm opacity-75">This will delete all your transactions and categories</p>
                    </button>
                </div>
            </div>

            {/* Confirm Clear Dialog */}
            {showConfirmClear && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/50" onClick={() => setShowConfirmClear(false)} />
                    <div className="relative z-10 w-full max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-zinc-900">
                        <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Clear All Data?</h3>
                        <p className="mb-6 text-zinc-600 dark:text-zinc-400">
                            This action cannot be undone. All your transactions and categories will be permanently deleted.
                        </p>
                        <div className="flex justify-end gap-3">
                            <button
                                onClick={() => setShowConfirmClear(false)}
                                className="rounded-lg border border-zinc-300 px-4 py-2 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleClearData}
                                className="rounded-lg bg-red-600 px-4 py-2 text-white hover:bg-red-700"
                            >
                                Clear All Data
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
