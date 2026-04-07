export interface ImportResult {
    success: boolean;
    imported: number;
    skipped: number;
    duplicates: DuplicateTransaction[];
    errors: ImportError[];
}

export interface DuplicateTransaction {
    incoming: Record<string, unknown>;
    existing: Record<string, unknown> | object;
    similarity: number;
}

export interface ImportError {
    row: number;
    message: string;
    data?: Record<string, unknown>;
}

export type ExportFormat = "csv" | "json";

export interface ExportOptions {
    format: ExportFormat;
    includeCategories: boolean;
    dateFrom?: string;
    dateTo?: string;
}
