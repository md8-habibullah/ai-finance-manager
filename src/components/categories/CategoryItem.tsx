"use client";

import { Category } from "@/types/category";

interface CategoryItemProps {
    category: Category;
    transactionCount?: number;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export default function CategoryItem({ category, transactionCount, onEdit, onDelete }: CategoryItemProps) {
    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm transition-shadow hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-xl"
                        style={{ backgroundColor: `${category.color}20` }}
                    >
                        {category.icon}
                    </div>
                    <div>
                        <p className="font-medium text-zinc-900 dark:text-zinc-100">{category.name}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">
                            {transactionCount || 0} transactions
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-1">
                    {category.isDefault && (
                        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
                            Default
                        </span>
                    )}
                    {onEdit && (
                        <button
                            onClick={() => onEdit(category.id)}
                            className="rounded p-1 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-700 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-200"
                            aria-label="Edit category"
                        >
                            ✏️
                        </button>
                    )}
                    {onDelete && !category.isDefault && (
                        <button
                            onClick={() => onDelete(category.id)}
                            className="rounded p-1 text-zinc-500 hover:bg-red-50 hover:text-red-600 dark:text-zinc-400 dark:hover:bg-red-900/20 dark:hover:text-red-400"
                            aria-label="Delete category"
                        >
                            🗑️
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
