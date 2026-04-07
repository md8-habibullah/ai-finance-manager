"use client";

import { CategoryBreakdown } from "@/services/statistics";

interface CategoryBreakdownProps {
    breakdown: CategoryBreakdown[];
    currency?: string;
}

export default function CategoryBreakdownChart({ breakdown, currency }: CategoryBreakdownProps) {
    if (breakdown.length === 0) {
        return (
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Category Breakdown</h3>
                <p className="text-center text-zinc-500 dark:text-zinc-400">No expense data available</p>
            </div>
        );
    }

    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Category Breakdown</h3>
            <div className="space-y-3">
                {breakdown.map((item) => (
                    <div key={item.categoryId} className="space-y-1">
                        <div className="flex items-center justify-between text-sm">
                            <div className="flex items-center gap-2">
                                <div className="h-3 w-3 rounded-full" style={{ backgroundColor: item.color }} />
                                <span className="font-medium text-zinc-700 dark:text-zinc-300">{item.categoryName}</span>
                            </div>
                            <span className="text-zinc-500 dark:text-zinc-400">{item.percentage.toFixed(1)}%</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
                            <div
                                className="h-full rounded-full transition-all duration-300"
                                style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
