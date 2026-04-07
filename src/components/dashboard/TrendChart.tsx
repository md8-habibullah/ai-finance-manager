"use client";

import { MonthlyTrend } from "@/services/statistics";
import { formatCurrency } from "@/utils/currency";

interface TrendChartProps {
    trends: MonthlyTrend[];
    currency?: string;
}

export default function TrendChart({ trends, currency }: TrendChartProps) {
    if (trends.length === 0) {
        return (
            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Monthly Trend</h3>
                <p className="text-center text-zinc-500 dark:text-zinc-400">No data available</p>
            </div>
        );
    }

    const maxValue = Math.max(...trends.flatMap((t) => [t.income, t.expenses]));

    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Monthly Trend</h3>
            <div className="flex items-end gap-2 h-40">
                {trends.map((trend) => (
                    <div key={trend.month} className="flex flex-1 flex-col items-center gap-1">
                        <div className="flex w-full gap-0.5 items-end h-32">
                            <div
                                className="flex-1 rounded-t bg-green-500 transition-all duration-300"
                                style={{ height: `${maxValue > 0 ? (trend.income / maxValue) * 100 : 0}%` }}
                                title={`Income: ${formatCurrency(trend.income, currency)}`}
                            />
                            <div
                                className="flex-1 rounded-t bg-red-500 transition-all duration-300"
                                style={{ height: `${maxValue > 0 ? (trend.expenses / maxValue) * 100 : 0}%` }}
                                title={`Expenses: ${formatCurrency(trend.expenses, currency)}`}
                            />
                        </div>
                        <span className="text-xs text-zinc-500 dark:text-zinc-400">
                            {trend.month.slice(5)}
                        </span>
                    </div>
                ))}
            </div>
            <div className="mt-3 flex items-center justify-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                    <div className="h-3 w-3 rounded bg-green-500" />
                    <span className="text-zinc-600 dark:text-zinc-400">Income</span>
                </div>
                <div className="flex items-center gap-1">
                    <div className="h-3 w-3 rounded bg-red-500" />
                    <span className="text-zinc-600 dark:text-zinc-400">Expenses</span>
                </div>
            </div>
        </div>
    );
}
