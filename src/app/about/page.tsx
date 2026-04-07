"use client";

import Link from "next/link";

const socialLinks = [
    { name: "Portfolio", url: "https://habibullah.dev/", icon: "🌐" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/md-habibullahs", icon: "💼" },
    { name: "Dev.to", url: "https://dev.to/md8_habibullah", icon: "📝" },
    { name: "GitHub", url: "https://github.com/md8-habibullah", icon: "🐙" },
];

export default function AboutPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">About</h1>

            {/* Project Info */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="mb-4 flex items-center gap-3">
                    <span className="text-4xl">💰</span>
                    <div>
                        <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">Finance Manager</h2>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Version 1.0.0</p>
                    </div>
                </div>
                <p className="text-zinc-600 dark:text-zinc-400">
                    A modern, fully responsive personal finance manager built with Next.js.
                    All data is stored locally in your browser for complete privacy - no server, no tracking, no accounts required.
                </p>
            </div>

            {/* Features */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Features</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {[
                        { icon: "📊", label: "Dashboard with charts" },
                        { icon: "💳", label: "Transaction management" },
                        { icon: "🏷️", label: "Custom categories" },
                        { icon: "📁", label: "Import/Export (JSON/CSV)" },
                        { icon: "🌙", label: "Dark mode support" },
                        { icon: "📱", label: "Fully responsive" },
                        { icon: "🔒", label: "100% private (LocalStorage)" },
                        { icon: "⌨️", label: "Keyboard shortcuts" },
                    ].map((feature) => (
                        <div key={feature.label} className="flex items-center gap-3 rounded-lg border border-zinc-100 p-3 dark:border-zinc-800">
                            <span className="text-xl">{feature.icon}</span>
                            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{feature.label}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tech Stack */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Tech Stack</h2>
                <div className="flex flex-wrap gap-2">
                    {["Next.js 16", "TypeScript", "Tailwind CSS 4", "React 19", "LocalStorage"].map((tech) => (
                        <span
                            key={tech}
                            className="rounded-full bg-zinc-100 px-3 py-1 text-sm text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300"
                        >
                            {tech}
                        </span>
                    ))}
                </div>
            </div>

            {/* Developer */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Developer</h2>
                <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-2xl text-white font-bold">
                        H
                    </div>
                    <div>
                        <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Md Habibullah</h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Full Stack Developer & UI/UX Enthusiast</p>
                        <Link href="https://habibullah.dev/" className="text-sm text-blue-600 hover:underline dark:text-blue-400">
                            habibullah.dev
                        </Link>
                    </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {socialLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-2 rounded-lg border border-zinc-200 p-3 text-center transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
                        >
                            <span className="text-2xl">{link.icon}</span>
                            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{link.name}</span>
                        </a>
                    ))}
                </div>
            </div>

            {/* License */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">License</h2>
                <p className="text-zinc-600 dark:text-zinc-400">
                    This project is open source and available under the MIT License.
                </p>
            </div>
        </div>
    );
}
