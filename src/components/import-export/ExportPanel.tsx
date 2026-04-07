"use client";

import { Transaction } from "@/types/transaction";
import { Category } from "@/types/category";
import { exportToJSON, exportToCSV, downloadFile } from "@/services/importExport";
import { useState } from "react";

interface ExportPanelProps {
    transactions: Transaction[];
    categories: Category[];
}

export default function ExportPanel({ transactions, categories }: ExportPanelProps) {
    const [format, setFormat] = useState<"json" | "csv">("json");
    const [includeCategories, setIncludeCategories] = useState(true);

    const handleExport = () => {
        let content: string;
        let filename: string;
        let mimeType: string;

        if (format === "json") {
            content = exportToJSON(transactions, includeCategories ? categories : []);
            filename = `finance-export-${new Date().toISOString().split("T")[0]}.json`;
            mimeType = "application/json";
        } else {
            content = exportToCSV(transactions, categories);
            filename = `finance-export-${new Date().toISOString().split("T")[0]}.csv`;
            mimeType = "text/csv";
        }

        downloadFile(content, filename, mimeType);
    };

    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Export Data</h3>

            <div className="space-y-4">
                <div>
                    <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Format</label>
                    <div className="flex gap-2">
                        <button
                            onClick={() => setFormat("json")}
                            className={`flex-1 rounded-lg px-4 py-2 font-medium transition-colors ${format === "json"
                                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                                    : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                                }`}
                        >
                            JSON
                        </button>
                        <button
                            onClick={() => setFormat("csv")}
                            className={`flex-1 rounded-lg px-4 py-2 font-medium transition-colors ${format === "csv"
                                    ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                                    : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                                }`}
                        >
                            CSV
                        </button>
                    </div>
                </div>

                <label className="flex items-center gap-2">
                    <input
                        type="checkbox"
                        checked={includeCategories}
                        onChange={(e) => setIncludeCategories(e.target.checked)}
                        className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span className="text-sm text-zinc-700 dark:text-zinc-300">Include categories</span>
                </label>

                <button
                    onClick={handleExport}
                    className="w-full rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    Export {transactions.length} Transactions
                </button>
            </div>
        </div>
    );
}
