import { Transaction } from "@/types/transaction";
import { Category } from "@/types/category";
import { DEFAULT_CURRENCY } from "@/utils/constants";

export interface Backup {
    timestamp: string;
    data: FinanceData;
}

export interface AppSettings {
    currency: string;
    theme: "light" | "dark" | "system";
    lastBackup: string;
}

export interface FinanceData {
    version: number;
    transactions: Transaction[];
    categories: Category[];
    backups: Backup[];
    settings: AppSettings;
}

export const CURRENT_SCHEMA_VERSION = 1;

export const DEFAULT_SETTINGS: AppSettings = {
    currency: DEFAULT_CURRENCY,
    theme: "system",
    lastBackup: "",
};

export const DEFAULT_FINANCE_DATA: FinanceData = {
    version: CURRENT_SCHEMA_VERSION,
    transactions: [],
    categories: [],
    backups: [],
    settings: DEFAULT_SETTINGS,
};
