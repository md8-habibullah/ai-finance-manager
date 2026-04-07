"use client";

import { useFinance } from "@/context/FinanceContext";
import ImportPanel from "@/components/import-export/ImportPanel";
import ExportPanel from "@/components/import-export/ExportPanel";
import { ImportResult } from "@/types/importExport";
import { useToast } from "@/context/ToastContext";

export default function ImportExportPage() {
    const { transactions, categories } = useFinance();
    const toast = useToast();

    const handleImportComplete = (result: ImportResult) => {
        if (result.success) {
            toast.success(`Imported ${result.imported} transactions, skipped ${result.skipped} duplicates`);
        } else {
            toast.error(`Import failed: ${result.errors.map((e) => e.message).join(", ")}`);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Import / Export</h1>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <ImportPanel onImportComplete={handleImportComplete} />
                <ExportPanel transactions={transactions} categories={categories} />
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
                <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Data Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-center sm:grid-cols-4">
                    <div>
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{transactions.length}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Transactions</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{categories.length}</p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Categories</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                            {transactions.filter((t) => t.type === "income").length}
                        </p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Income</p>
                    </div>
                    <div>
                        <p className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                            {transactions.filter((t) => t.type === "expense").length}
                        </p>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Expenses</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
