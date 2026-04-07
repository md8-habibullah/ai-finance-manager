"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import Sidebar from "./Sidebar";

const navItems = [
    { href: "/", label: "Dashboard", icon: "📊" },
    { href: "/transactions", label: "Transactions", icon: "💳" },
    { href: "/categories", label: "Categories", icon: "🏷️" },
    { href: "/import-export", label: "Import/Export", icon: "📁" },
];

export default function MobileNav() {
    const pathname = usePathname();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <>
            <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
            <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 md:hidden">
                <div className="flex items-center justify-around py-2">
                    {/* Sidebar toggle button - first item */}
                    <button
                        onClick={() => setSidebarOpen(true)}
                        className="flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium text-zinc-600 dark:text-zinc-400"
                        aria-label="Open menu"
                    >
                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                        <span>Menu</span>
                    </button>

                    {navItems.slice(1).map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex flex-col items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium transition-colors ${pathname === item.href
                                    ? "text-blue-600 dark:text-blue-400"
                                    : "text-zinc-600 dark:text-zinc-400"
                                }`}
                        >
                            <span className="text-xl">{item.icon}</span>
                            <span>{item.label}</span>
                        </Link>
                    ))}
                </div>
            </nav>
        </>
    );
}
