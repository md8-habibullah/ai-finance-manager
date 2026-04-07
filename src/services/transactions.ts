import { Transaction, TransactionFormData } from "@/types/transaction";
import { generateId } from "@/utils/id";
import { loadFinanceData, saveFinanceData } from "./storage/localStorage";
import { createBackup } from "./storage/backup";

export function getAllTransactions(): Transaction[] {
    const { data } = loadFinanceData();
    return data.transactions;
}

export function getTransactionById(id: string): Transaction | undefined {
    const transactions = getAllTransactions();
    return transactions.find((t) => t.id === id);
}

export function createTransaction(formData: TransactionFormData): Transaction {
    const { data } = loadFinanceData();

    const newTransaction: Transaction = {
        ...formData,
        id: generateId(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    createBackup(data);
    data.transactions.push(newTransaction);
    saveFinanceData(data);

    return newTransaction;
}

export function updateTransaction(id: string, formData: Partial<TransactionFormData>): Transaction | null {
    const { data } = loadFinanceData();
    const index = data.transactions.findIndex((t) => t.id === id);

    if (index === -1) return null;

    createBackup(data);
    data.transactions[index] = {
        ...data.transactions[index],
        ...formData,
        updatedAt: new Date().toISOString(),
    };

    saveFinanceData(data);
    return data.transactions[index];
}

export function deleteTransaction(id: string): boolean {
    const { data } = loadFinanceData();
    const index = data.transactions.findIndex((t) => t.id === id);

    if (index === -1) return false;

    createBackup(data);
    data.transactions.splice(index, 1);
    saveFinanceData(data);

    return true;
}

export function getTransactionsByDateRange(startDate: string, endDate: string): Transaction[] {
    const transactions = getAllTransactions();
    return transactions.filter((t) => t.date >= startDate && t.date <= endDate);
}

export function getTransactionsByCategory(categoryId: string): Transaction[] {
    const transactions = getAllTransactions();
    return transactions.filter((t) => t.categoryId === categoryId);
}
