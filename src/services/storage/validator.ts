import { FinanceData, CURRENT_SCHEMA_VERSION } from "./schema";
import { Transaction } from "@/types/transaction";
import { Category } from "@/types/category";

export interface ValidationResult {
    valid: boolean;
    errors: string[];
}

export function validateFinanceData(data: unknown): ValidationResult {
    const errors: string[] = [];

    if (!data || typeof data !== "object") {
        errors.push("Data must be an object");
        return { valid: false, errors };
    }

    const obj = data as Record<string, unknown>;

    if (typeof obj.version !== "number") {
        errors.push("Missing or invalid version");
    }

    if (!Array.isArray(obj.transactions)) {
        errors.push("Missing or invalid transactions array");
    } else {
        obj.transactions.forEach((t, i) => {
            const txErrors = validateTransaction(t);
            if (txErrors.length > 0) {
                errors.push(`Transaction[${i}]: ${txErrors.join(", ")}`);
            }
        });
    }

    if (!Array.isArray(obj.categories)) {
        errors.push("Missing or invalid categories array");
    } else {
        obj.categories.forEach((c, i) => {
            const catErrors = validateCategory(c);
            if (catErrors.length > 0) {
                errors.push(`Category[${i}]: ${catErrors.join(", ")}`);
            }
        });
    }

    return { valid: errors.length === 0, errors };
}

function validateTransaction(t: unknown): string[] {
    const errors: string[] = [];
    if (!t || typeof t !== "object") return ["Must be an object"];

    const obj = t as Record<string, unknown>;

    if (typeof obj.id !== "string" || !obj.id) errors.push("Missing id");
    if (obj.type !== "income" && obj.type !== "expense") errors.push("Invalid type");
    if (typeof obj.amount !== "number" || obj.amount < 0) errors.push("Invalid amount");
    if (typeof obj.categoryId !== "string" || !obj.categoryId) errors.push("Missing categoryId");
    if (typeof obj.description !== "string") errors.push("Missing description");
    if (typeof obj.date !== "string" || isNaN(Date.parse(obj.date as string))) errors.push("Invalid date");

    return errors;
}

function validateCategory(c: unknown): string[] {
    const errors: string[] = [];
    if (!c || typeof c !== "object") return ["Must be an object"];

    const obj = c as Record<string, unknown>;

    if (typeof obj.id !== "string" || !obj.id) errors.push("Missing id");
    if (typeof obj.name !== "string" || !obj.name) errors.push("Missing name");
    if (obj.type !== "income" && obj.type !== "expense") errors.push("Invalid type");
    if (typeof obj.color !== "string" || !obj.color.match(/^#[0-9A-Fa-f]{6}$/)) errors.push("Invalid color");

    return errors;
}

export function needsMigration(data: FinanceData): boolean {
    return data.version !== CURRENT_SCHEMA_VERSION;
}
