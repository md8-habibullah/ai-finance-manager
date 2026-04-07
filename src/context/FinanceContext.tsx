"use client";

import React, { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { Transaction, TransactionFormData } from "@/types/transaction";
import { Category, CategoryFormData } from "@/types/category";
import { FinanceData, DEFAULT_FINANCE_DATA } from "@/services/storage/schema";
import { loadFinanceData, saveFinanceData } from "@/services/storage/localStorage";
import { createBackup } from "@/services/storage/backup";
import { needsMigration, migrateData } from "@/services/storage/migration";
import { DEFAULT_CATEGORIES } from "@/config/defaultCategories";
import { generateId } from "@/utils/id";
import { useToast } from "./ToastContext";

interface FinanceContextType {
    transactions: Transaction[];
    categories: Category[];
    settings: FinanceData["settings"];
    isLoading: boolean;
    addTransaction: (data: TransactionFormData) => Transaction | null;
    updateTransaction: (id: string, data: Partial<TransactionFormData>) => Transaction | null;
    deleteTransaction: (id: string) => boolean;
    addCategory: (data: CategoryFormData) => Category | null;
    updateCategory: (id: string, data: Partial<CategoryFormData>) => Category | null;
    deleteCategory: (id: string) => boolean;
    updateSettings: (settings: Partial<FinanceData["settings"]>) => void;
    seedDefaultCategories: () => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export function FinanceProvider({ children }: { children: ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [settings, setSettings] = useState<FinanceData["settings"]>(DEFAULT_FINANCE_DATA.settings);
    const [isLoading, setIsLoading] = useState(true);
    const toast = useToast();

    useEffect(() => {
        try {
            let { data } = loadFinanceData();

            if (needsMigration(data)) {
                data = migrateData(data);
                saveFinanceData(data);
            }

            setTransactions(data.transactions || []);
            setCategories(data.categories || []);
            setSettings(data.settings || DEFAULT_FINANCE_DATA.settings);

            if ((data.categories || []).length === 0) {
                seedDefaultCategoriesInternal(data);
            }
        } catch (error) {
            console.error("Failed to load finance data:", error);
            toast.error("Failed to load data from storage");
        } finally {
            setIsLoading(false);
        }
    }, []);

    const saveData = useCallback((updatedData: FinanceData) => {
        const result = saveFinanceData(updatedData);
        if (!result.success) {
            toast.error(result.error || "Failed to save data");
        }
    }, [toast]);

    const addTransaction = useCallback((data: TransactionFormData): Transaction | null => {
        const newTransaction: Transaction = {
            ...data,
            id: generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        setTransactions((prev) => {
            const updated = [...prev, newTransaction];
            const financeData: FinanceData = {
                version: 1,
                transactions: updated,
                categories,
                backups: [],
                settings,
            };
            createBackup(financeData);
            saveData(financeData);
            return updated;
        });

        toast.success("Transaction added");
        return newTransaction;
    }, [categories, settings, saveData, toast]);

    const updateTransaction = useCallback((id: string, data: Partial<TransactionFormData>): Transaction | null => {
        let updated: Transaction | undefined;
        setTransactions((prev) => {
            const index = prev.findIndex((t) => t.id === id);
            if (index === -1) return prev;

            const newTransactions = [...prev];
            updated = {
                ...newTransactions[index],
                ...data,
                updatedAt: new Date().toISOString(),
            };
            newTransactions[index] = updated!;

            const financeData: FinanceData = {
                version: 1,
                transactions: newTransactions,
                categories,
                backups: [],
                settings,
            };
            createBackup(financeData);
            saveData(financeData);
            return newTransactions;
        });

        if (updated) {
            toast.success("Transaction updated");
        }
        return updated || null;
    }, [categories, settings, saveData, toast]);

    const deleteTransaction = useCallback((id: string): boolean => {
        let deleted = false;
        setTransactions((prev) => {
            const index = prev.findIndex((t) => t.id === id);
            if (index === -1) return prev;

            const newTransactions = [...prev];
            newTransactions.splice(index, 1);
            deleted = true;

            const financeData: FinanceData = {
                version: 1,
                transactions: newTransactions,
                categories,
                backups: [],
                settings,
            };
            createBackup(financeData);
            saveData(financeData);
            return newTransactions;
        });

        if (deleted) {
            toast.success("Transaction deleted");
        }
        return deleted;
    }, [categories, settings, saveData, toast]);

    const addCategory = useCallback((data: CategoryFormData): Category | null => {
        const newCategory: Category = {
            ...data,
            id: generateId(),
            isDefault: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        setCategories((prev) => {
            const updated = [...prev, newCategory];
            const financeData: FinanceData = {
                version: 1,
                transactions,
                categories: updated,
                backups: [],
                settings,
            };
            createBackup(financeData);
            saveData(financeData);
            return updated;
        });

        toast.success("Category added");
        return newCategory;
    }, [transactions, settings, saveData, toast]);

    const updateCategory = useCallback((id: string, data: Partial<CategoryFormData>): Category | null => {
        let updated: Category | undefined;
        setCategories((prev) => {
            const index = prev.findIndex((c) => c.id === id);
            if (index === -1) return prev;

            const newCategories = [...prev];
            updated = {
                ...newCategories[index],
                ...data,
                updatedAt: new Date().toISOString(),
            };
            newCategories[index] = updated!;

            const financeData: FinanceData = {
                version: 1,
                transactions,
                categories: newCategories,
                backups: [],
                settings,
            };
            createBackup(financeData);
            saveData(financeData);
            return newCategories;
        });

        if (updated) {
            toast.success("Category updated");
        }
        return updated || null;
    }, [transactions, settings, saveData, toast]);

    const deleteCategory = useCallback((id: string): boolean => {
        let deleted = false;
        setCategories((prev) => {
            const index = prev.findIndex((c) => c.id === id);
            if (index === -1 || prev[index].isDefault) return prev;

            const newCategories = [...prev];
            newCategories.splice(index, 1);
            deleted = true;

            const financeData: FinanceData = {
                version: 1,
                transactions,
                categories: newCategories,
                backups: [],
                settings,
            };
            createBackup(financeData);
            saveData(financeData);
            return newCategories;
        });

        if (deleted) {
            toast.success("Category deleted");
        }
        return deleted;
    }, [transactions, settings, saveData, toast]);

    const updateSettings = useCallback((newSettings: Partial<FinanceData["settings"]>) => {
        setSettings((prev) => {
            const updated = { ...prev, ...newSettings };
            const financeData: FinanceData = {
                version: 1,
                transactions,
                categories,
                backups: [],
                settings: updated,
            };
            saveData(financeData);
            return updated;
        });
    }, [transactions, categories, saveData]);

    const seedDefaultCategoriesInternal = useCallback((data: FinanceData) => {
        const defaultCats: Category[] = DEFAULT_CATEGORIES.map((c) => ({
            ...c,
            id: generateId(),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }));

        data.categories = defaultCats;
        saveFinanceData(data);
        setCategories(defaultCats);
    }, []);

    const seedDefaultCategories = useCallback(() => {
        const financeData: FinanceData = {
            version: 1,
            transactions,
            categories,
            backups: [],
            settings,
        };
        seedDefaultCategoriesInternal(financeData);
        toast.success("Default categories restored");
    }, [transactions, categories, settings, seedDefaultCategoriesInternal, toast]);

    return (
        <FinanceContext.Provider
            value={{
                transactions,
                categories,
                settings,
                isLoading,
                addTransaction,
                updateTransaction,
                deleteTransaction,
                addCategory,
                updateCategory,
                deleteCategory,
                updateSettings,
                seedDefaultCategories,
            }}
        >
            {children}
        </FinanceContext.Provider>
    );
}

export function useFinance() {
    const context = useContext(FinanceContext);
    if (!context) {
        throw new Error("useFinance must be used within a FinanceProvider");
    }
    return context;
}
