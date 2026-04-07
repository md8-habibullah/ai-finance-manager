"use client";

import { Transaction } from "@/types/transaction";
import { Category } from "@/types/category";
import { formatDate } from "@/utils/date";
import { formatCurrency } from "@/utils/currency";

interface RecentTransactionsProps {
    transactions: Transaction[];
    categories: Category[];
    currency?: string;
}

export default function RecentTransactions({ transactions, categories, currency }: RecentTransactionsProps) {
    const categoryMap = new Map(categories.map((c) => [c.id, c]));

    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Recent Transactions</h3>
            {transactions.length === 0 ? (
                <p className="py-8 text-center text-zinc-500 dark:text-zinc-400">No transactions yet</p>
            ) : (
                <div className="space-y-3">
                    {transactions.slice(0, 5).map((tx) => {
                        const category = categoryMap.get(tx.categoryId);
                        return (
                            <div
                                key={tx.id}
                                className="flex items-center justify-between border-b border-zinc-100 pb-3 last:border-0 last:pb-0 dark:border-zinc-800"
                            >
                                <div className="flex items-center gap-3">
                                    <span className="text-xl">{category?.icon || "💵"}</span>
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-zinc-100">{tx.description}</p>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                                            {category?.name || "Unknown"} • {formatDate(tx.date)}
                                        </p>
                                    </div>
                                </div>
                                <span className={`font-semibold ${tx.type === "income" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                                    {tx.type === "income" ? "+" : "-"}{formatCurrency(tx.amount, currency)}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
