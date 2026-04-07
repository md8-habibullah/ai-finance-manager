export interface Transaction {
    id: string;
    type: "income" | "expense";
    amount: number; // Stored in cents to avoid float issues
    categoryId: string;
    description: string;
    date: string; // ISO 8601 date string
    createdAt: string; // ISO 8601 timestamp
    updatedAt: string; // ISO 8601 timestamp
    tags?: string[];
}

export type TransactionFormData = Omit<Transaction, "id" | "createdAt" | "updatedAt">;
