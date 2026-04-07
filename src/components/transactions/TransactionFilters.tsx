"use client";

import { TransactionFilters, SortOptions, DEFAULT_FILTERS, DEFAULT_SORT } from "@/types/filter";
import { useCategories } from "@/hooks/useCategories";

interface TransactionFiltersProps {
    filters: TransactionFilters;
    sort: SortOptions;
    onFilterChange: (key: keyof TransactionFilters, value: string | number) => void;
    onSortChange: (field: SortOptions["field"]) => void;
    onReset: () => void;
}

export default function TransactionFiltersComponent({ filters, sort, onFilterChange, onSortChange, onReset }: TransactionFiltersProps) {
    const { getCategoriesByType } = useCategories();
    const expenseCategories = getCategoriesByType("expense");
    const incomeCategories = getCategoriesByType("income");
    const categories = filters.type === "income" ? incomeCategories : filters.type === "expense" ? expenseCategories : [...expenseCategories, ...incomeCategories];

    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div>
                    <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Search</label>
                    <input
                        type="text"
                        value={filters.search}
                        onChange={(e) => onFilterChange("search", e.target.value)}
                        className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                        placeholder="Search transactions..."
                    />
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Type</label>
                    <select
                        value={filters.type}
                        onChange={(e) => onFilterChange("type", e.target.value)}
                        className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                    >
                        <option value="all">All</option>
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Category</label>
                    <select
                        value={filters.categoryId}
                        onChange={(e) => onFilterChange("categoryId", e.target.value)}
                        className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                    >
                        <option value="">All Categories</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Sort By</label>
                    <div className="flex gap-2">
                        <select
                            value={sort.field}
                            onChange={(e) => onSortChange(e.target.value as SortOptions["field"])}
                            className="flex-1 rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                        >
                            <option value="date">Date</option>
                            <option value="amount">Amount</option>
                            <option value="description">Description</option>
                        </select>
                        <button
                            onClick={() => onSortChange(sort.field)}
                            className="rounded-lg border border-zinc-300 px-3 py-2 hover:bg-zinc-100 dark:border-zinc-600 dark:hover:bg-zinc-800"
                        >
                            {sort.order === "asc" ? "↑" : "↓"}
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-4 flex justify-end">
                <button
                    onClick={onReset}
                    className="rounded-lg border border-zinc-300 px-4 py-2 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                    Reset Filters
                </button>
            </div>
        </div>
    );
}
