import { FinanceData, DEFAULT_FINANCE_DATA, CURRENT_SCHEMA_VERSION } from "./schema";
import { STORAGE_KEY, BACKUP_KEY } from "@/utils/constants";
import type { Backup } from "./schema";

export interface StorageResult<T> {
    success: boolean;
    data: T;
    error?: string;
}

function isQuotaExceededError(error: unknown): boolean {
    if (error instanceof DOMException) {
        return error.name === "QuotaExceededError";
    }
    if (error instanceof Error) {
        return error.name === "QuotaExceededError" || error.message.includes("quota");
    }
    return false;
}

export function loadFinanceData(): StorageResult<FinanceData> {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            return { success: true, data: DEFAULT_FINANCE_DATA };
        }

        const parsed = JSON.parse(stored);
        return { success: true, data: parsed };
    } catch (error) {
        console.error("Failed to load finance data:", error);
        return {
            success: false,
            data: DEFAULT_FINANCE_DATA,
            error: error instanceof Error ? error.message : "Unknown error loading data",
        };
    }
}

export function saveFinanceData(data: FinanceData): StorageResult<void> {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        return { success: true, data: undefined };
    } catch (error) {
        if (isQuotaExceededError(error)) {
            // Try to free up space by removing old backups
            const trimmedData = trimBackups(data);
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmedData));
                return { success: true, data: undefined };
            } catch (retryError) {
                return {
                    success: false,
                    data: undefined,
                    error: "Storage quota exceeded. Please export and clear some data.",
                };
            }
        }

        return {
            success: false,
            data: undefined,
            error: error instanceof Error ? error.message : "Unknown error saving data",
        };
    }
}

export function loadBackups(): Backup[] {
    try {
        const stored = localStorage.getItem(BACKUP_KEY);
        if (!stored) return [];
        return JSON.parse(stored);
    } catch {
        return [];
    }
}

export function saveBackups(backups: Backup[]): void {
    try {
        localStorage.setItem(BACKUP_KEY, JSON.stringify(backups));
    } catch (error) {
        console.error("Failed to save backups:", error);
    }
}

function trimBackups(data: FinanceData): FinanceData {
    if (data.backups.length <= 1) return data;
    return {
        ...data,
        backups: data.backups.slice(-1),
    };
}

export function clearAllData(): StorageResult<void> {
    try {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(BACKUP_KEY);
        return { success: true, data: undefined };
    } catch (error) {
        return {
            success: false,
            data: undefined,
            error: error instanceof Error ? error.message : "Unknown error clearing data",
        };
    }
}
