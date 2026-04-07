import { Transaction, TransactionFormData } from "@/types/transaction";
import { ImportResult, DuplicateTransaction } from "@/types/importExport";
import { generateId } from "@/utils/id";
import { getAllTransactions, createTransaction } from "./transactions";
import { getAllCategories, createCategory } from "./categories";
import { Category } from "@/types/category";

export function exportToJSON(transactions: Transaction[], categories: Category[]): string {
    return JSON.stringify({ transactions, categories }, null, 2);
}

export function exportToCSV(transactions: Transaction[], categories: Category[]): string {
    const headers = ["Date", "Type", "Amount", "Category", "Description", "Tags"];
    const categoryMap = new Map(categories.map((c) => [c.id, c.name]));

    const rows = transactions.map((t) => [
        t.date,
        t.type,
        (t.amount / 100).toFixed(2),
        categoryMap.get(t.categoryId) || "Unknown",
        `"${t.description.replace(/"/g, '""')}"`,
        (t.tags || []).join(";"),
    ]);

    return [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
}

export function downloadFile(content: string, filename: string, mimeType: string): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

export function importFromJSON(content: string): ImportResult {
    try {
        const parsed = JSON.parse(content);
        return processImport(parsed);
    } catch {
        return {
            success: false,
            imported: 0,
            skipped: 0,
            duplicates: [],
            errors: [{ row: 0, message: "Invalid JSON format" }],
        };
    }
}

export function importFromCSV(content: string): ImportResult {
    const lines = content.trim().split("\n");
    if (lines.length < 2) {
        return {
            success: false,
            imported: 0,
            skipped: 0,
            duplicates: [],
            errors: [{ row: 0, message: "CSV must have at least a header and one data row" }],
        };
    }

    const headers = lines[0].split(",").map((h) => h.trim());
    const transactions: Record<string, unknown>[] = [];

    for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i]);
        const row: Record<string, unknown> = {};
        headers.forEach((h, idx) => {
            row[h] = values[idx] || "";
        });
        transactions.push(row);
    }

    return processImport({ transactions });
}

function parseCSVLine(line: string): string[] {
    const result: string[] = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
            if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === "," && !inQuotes) {
            result.push(current.trim());
            current = "";
        } else {
            current += char;
        }
    }
    result.push(current.trim());
    return result;
}

function processImport(data: Record<string, unknown>): ImportResult {
    const result: ImportResult = {
        success: true,
        imported: 0,
        skipped: 0,
        duplicates: [],
        errors: [],
    };

    const existingTransactions = getAllTransactions();
    const transactions = (data.transactions as Record<string, unknown>[]) || [];

    for (let i = 0; i < transactions.length; i++) {
        const tx = transactions[i];
        try {
            const amount = typeof tx.amount === "number" ? tx.amount : Math.round(parseFloat(tx.amount as string) * 100);

            const formData: TransactionFormData = {
                type: (tx.type as "income" | "expense") || "expense",
                amount,
                categoryId: (tx.categoryId as string) || "",
                description: (tx.description as string) || "",
                date: (tx.date as string) || new Date().toISOString().split("T")[0],
                tags: tx.tags as string[] | undefined,
            };

            const isDuplicate = checkDuplicate(formData, existingTransactions);
            if (isDuplicate) {
                result.duplicates.push({
                  incoming: tx,
                  existing: isDuplicate as unknown as Record<string, unknown>,
                  similarity: 1,
                });
                result.skipped++;
            } else {
                createTransaction(formData);
                result.imported++;
            }
        } catch (error) {
            result.errors.push({
                row: i + 1,
                message: error instanceof Error ? error.message : "Unknown error",
                data: tx,
            });
        }
    }

    return result;
}

function checkDuplicate(
    incoming: TransactionFormData,
    existing: Transaction[]
): Transaction | null {
    return existing.find((t) => {
        const sameAmount = t.amount === incoming.amount;
        const sameDate = t.date === incoming.date;
        const sameCategory = t.categoryId === incoming.categoryId;
        const similarDescription = levenshteinDistance(t.description, incoming.description) <= 3;

        return sameAmount && sameDate && sameCategory && similarDescription;
    }) || null;
}

function levenshteinDistance(a: string, b: string): number {
    const matrix: number[][] = [];

    for (let i = 0; i <= b.length; i++) {
        matrix[i] = [i];
    }
    for (let j = 0; j <= a.length; j++) {
        matrix[0][j] = j;
    }

    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            if (b.charAt(i - 1) === a.charAt(j - 1)) {
                matrix[i][j] = matrix[i - 1][j - 1];
            } else {
                matrix[i][j] = Math.min(
                    matrix[i - 1][j - 1] + 1,
                    matrix[i][j - 1] + 1,
                    matrix[i - 1][j] + 1
                );
            }
        }
    }

    return matrix[b.length][a.length];
}
