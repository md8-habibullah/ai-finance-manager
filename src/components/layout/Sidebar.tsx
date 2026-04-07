"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

const navItems = [
    { href: "/", label: "Dashboard", icon: "📊" },
    { href: "/transactions", label: "Transactions", icon: "💳" },
    { href: "/categories", label: "Categories", icon: "🏷️" },
    { href: "/import-export", label: "Import/Export", icon: "📁" },
];

const secondaryItems = [
    { href: "/settings", label: "Settings", icon: "⚙️" },
    { href: "/help", label: "Help & FAQ", icon: "❓" },
    { href: "/about", label: "About", icon: "ℹ️" },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
    const pathname = usePathname();

    const getLinkClass = (href: string) => {
        const isActive = pathname === href;
        return `mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
            ? "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400"
            : "text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
            }`;
    };

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 transition-opacity md:hidden"
                    onClick={onClose}
                    aria-hidden="true"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed left-0 top-0 z-50 h-full w-64 transform bg-zinc-50 shadow-xl transition-transform duration-300 ease-in-out dark:bg-zinc-950 ${isOpen ? "translate-x-0" : "-translate-x-full"
                    } md:translate-x-0`}
            >
                <div className="flex h-full flex-col">
                    {/* Header */}
                    <div className="flex h-16 items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4">
                        <Link href="/" className="flex items-center gap-2 text-xl font-bold text-zinc-900 dark:text-zinc-100">
                            <span>💰</span>
                            <span>Finance Manager</span>
                        </Link>
                        <button
                            onClick={onClose}
                            className="rounded p-1 text-zinc-500 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800 md:hidden"
                            aria-label="Close sidebar"
                        >
                            ✕
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 overflow-y-auto p-4">
                        <div className="mb-4">
                            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                Main
                            </p>
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={onClose}
                                    className={getLinkClass(item.href)}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    <span>{item.label}</span>
                                </Link>
                            ))}
                        </div>

                        <div className="border-t border-zinc-200 pt-4 dark:border-zinc-800">
                            <p className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                                More
                            </p>
                            {secondaryItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={onClose}
                                    className={getLinkClass(item.href)}
                                >
                                    <span className="text-lg">{item.icon}</span>
                                    <span>{item.label}</span>
                                </Link>
                            ))}
                        </div>
                    </nav>

                    {/* Footer */}
                    <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Data stored locally in your browser
                        </p>
                    </div>
                </div>
            </aside>
        </>
    );
}

