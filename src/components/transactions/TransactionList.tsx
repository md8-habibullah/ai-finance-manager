"use client";

import { Transaction } from "@/types/transaction";
import { Category } from "@/types/category";
import TransactionItem from "./TransactionItem";
import EmptyState from "@/components/shared/EmptyState";

interface TransactionListProps {
    transactions: Transaction[];
    categories: Category[];
    currency?: string;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export default function TransactionList({ transactions, categories, currency, onEdit, onDelete }: TransactionListProps) {
    const categoryMap = new Map(categories.map((c) => [c.id, c]));

    if (transactions.length === 0) {
        return (
            <EmptyState
                icon="💳"
                title="No transactions found"
                description="Try adjusting your filters or add a new transaction."
            />
        );
    }

    return (
        <div className="space-y-3">
            {transactions.map((tx) => (
                <TransactionItem
                    key={tx.id}
                    transaction={tx}
                    category={categoryMap.get(tx.categoryId)}
                    currency={currency}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </div>
    );
}
