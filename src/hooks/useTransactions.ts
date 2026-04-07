"use client";

import { useMemo } from "react";
import { useFinance } from "@/context/FinanceContext";
import { Transaction, TransactionFormData } from "@/types/transaction";
import { TransactionFilters, SortOptions, DEFAULT_FILTERS, DEFAULT_SORT } from "@/types/filter";

export function useTransactions() {
    const { transactions, addTransaction, updateTransaction, deleteTransaction } = useFinance();

    const getTransactionById = (id: string): Transaction | undefined => {
        return transactions.find((t) => t.id === id);
    };

    return {
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        getTransactionById,
    };
}

export function useFilteredTransactions(filters: TransactionFilters, sort: SortOptions) {
    const { transactions } = useFinance();

    const filtered = useMemo(() => {
        let result = [...transactions];

        // Filter by search
        if (filters.search) {
            const search = filters.search.toLowerCase();
            result = result.filter(
                (t) =>
                    t.description.toLowerCase().includes(search) ||
                    t.tags?.some((tag) => tag.toLowerCase().includes(search))
            );
        }

        // Filter by type
        if (filters.type !== "all") {
            result = result.filter((t) => t.type === filters.type);
        }

        // Filter by category
        if (filters.categoryId) {
            result = result.filter((t) => t.categoryId === filters.categoryId);
        }

        // Filter by date range
        if (filters.dateFrom) {
            result = result.filter((t) => t.date >= filters.dateFrom);
        }
        if (filters.dateTo) {
            result = result.filter((t) => t.date <= filters.dateTo);
        }

        // Filter by amount range
        if (filters.amountMin > 0) {
            result = result.filter((t) => t.amount >= filters.amountMin);
        }
        if (filters.amountMax > 0) {
            result = result.filter((t) => t.amount <= filters.amountMax);
        }

        // Sort
        result.sort((a, b) => {
            let comparison = 0;
            switch (sort.field) {
                case "date":
                    comparison = new Date(a.date).getTime() - new Date(b.date).getTime();
                    break;
                case "amount":
                    comparison = a.amount - b.amount;
                    break;
                case "description":
                    comparison = a.description.localeCompare(b.description);
                    break;
            }
            return sort.order === "asc" ? comparison : -comparison;
        });

        return result;
    }, [transactions, filters, sort]);

    return filtered;
}
