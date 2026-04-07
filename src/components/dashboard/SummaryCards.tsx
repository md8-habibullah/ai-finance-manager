"use client";

import { formatCurrency } from "@/utils/currency";

interface SummaryCardsProps {
    totalIncome: number;
    totalExpenses: number;
    balance: number;
    currency?: string;
}

export default function SummaryCards({ totalIncome, totalExpenses, balance, currency }: SummaryCardsProps) {
    return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total Income</p>
                        <p className="mt-1 text-2xl font-bold text-green-600 dark:text-green-400">
                            {formatCurrency(totalIncome, currency)}
                        </p>
                    </div>
                    <span className="text-3xl">📈</span>
                </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Total Expenses</p>
                        <p className="mt-1 text-2xl font-bold text-red-600 dark:text-red-400">
                            {formatCurrency(totalExpenses, currency)}
                        </p>
                    </div>
                    <span className="text-3xl">📉</span>
                </div>
            </div>
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Balance</p>
                        <p className={`mt-1 text-2xl font-bold ${balance >= 0 ? "text-blue-600 dark:text-blue-400" : "text-red-600 dark:text-red-400"}`}>
                            {formatCurrency(balance, currency)}
                        </p>
                    </div>
                    <span className="text-3xl">💰</span>
                </div>
            </div>
        </div>
    );
}
