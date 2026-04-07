"use client";

import { Transaction } from "@/types/transaction";
import { Category } from "@/types/category";
import { formatDate } from "@/utils/date";
import { formatCurrency } from "@/utils/currency";

interface TransactionItemProps {
    transaction: Transaction;
    category?: Category;
    currency?: string;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export default function TransactionItem({ transaction, category, currency, onEdit, onDelete }: TransactionItemProps) {
    return (
        <div className="flex items-center justify-between rounded-lg border border-zinc-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-3">
                <span className="text-2xl">{category?.icon || "💵"}</span>
                <div>
                    <p className="font-medium text-zinc-900 dark:text-zinc-100">{transaction.description}</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">
                        {category?.name || "Unknown"} • {formatDate(transaction.date)}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <span className={`font-semibold ${transaction.type === "income" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                    {transaction.type === "income" ? "+" : "-"}{formatCurrency(transaction.amount, currency)}
                </span>
                {onEdit && (
                    <button
                        onClick={() => onEdit(transaction.id)}
                        className="rounded p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                        aria-label="Edit transaction"
                    >
                        ✏️
                    </button>
                )}
                {onDelete && (
                    <button
                        onClick={() => onDelete(transaction.id)}
                        className="rounded p-1 text-zinc-500 hover:bg-red-50 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                        aria-label="Delete transaction"
                    >
                        🗑️
                    </button>
                )}
            </div>
        </div>
    );
}
