"use client";

import Link from "next/link";

const faqs = [
    {
        question: "How do I add a transaction?",
        answer: "Click the + button (FAB) in the bottom-right corner, or go to Transactions page and click 'Add Transaction'. Fill in the details and submit.",
    },
    {
        question: "Where is my data stored?",
        answer: "All your data is stored locally in your browser's LocalStorage. It never leaves your device, ensuring complete privacy.",
    },
    {
        question: "How do I backup my data?",
        answer: "Go to Import/Export page and click 'Export' to download your data as JSON or CSV. You can import it back anytime.",
    },
    {
        question: "Can I use this on multiple devices?",
        answer: "Since data is stored locally, each device has its own data. Use the Import/Export feature to transfer data between devices.",
    },
    {
        question: "How do I delete a transaction?",
        answer: "Go to Transactions page, find the transaction, and click the trash icon. Confirm the deletion in the dialog.",
    },
    {
        question: "What happens if I clear my browser data?",
        answer: "Clearing browser data will delete your finance data. Make sure to export your data regularly as a backup.",
    },
];

const shortcuts = [
  { key: "N", action: "New transaction" },
  { key: "I", action: "New income" },
  { key: "E", action: "New expense" },
  { key: "Escape", action: "Close modal/dialog" },
];

export default function HelpPage() {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Help & FAQ</h1>

            {/* Quick Links */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Quick Links</h2>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    <Link href="/" className="flex items-center gap-3 rounded-lg border border-zinc-200 p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
                        <span className="text-2xl">📊</span>
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Dashboard</span>
                    </Link>
                    <Link href="/transactions" className="flex items-center gap-3 rounded-lg border border-zinc-200 p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
                        <span className="text-2xl">💳</span>
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Transactions</span>
                    </Link>
                    <Link href="/categories" className="flex items-center gap-3 rounded-lg border border-zinc-200 p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
                        <span className="text-2xl">🏷️</span>
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Categories</span>
                    </Link>
                    <Link href="/import-export" className="flex items-center gap-3 rounded-lg border border-zinc-200 p-4 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800">
                        <span className="text-2xl">📁</span>
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Import/Export</span>
                    </Link>
                </div>
            </div>

            {/* Keyboard Shortcuts */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Keyboard Shortcuts</h2>
                <div className="space-y-2">
                    {shortcuts.map((shortcut) => (
                        <div key={shortcut.key} className="flex items-center justify-between">
                            <span className="text-zinc-700 dark:text-zinc-300">{shortcut.action}</span>
                            <kbd className="rounded-md border border-zinc-300 bg-zinc-100 px-2 py-1 text-sm font-mono dark:border-zinc-600 dark:bg-zinc-800">
                                {shortcut.key}
                            </kbd>
                        </div>
                    ))}
                </div>
            </div>

            {/* FAQs */}
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h2 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div key={index} className="border-b border-zinc-100 pb-4 last:border-0 last:pb-0 dark:border-zinc-800">
                            <h3 className="font-medium text-zinc-900 dark:text-zinc-100">{faq.question}</h3>
                            <p className="mt-1 text-zinc-600 dark:text-zinc-400">{faq.answer}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
