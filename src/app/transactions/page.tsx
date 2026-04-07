"use client";

import { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import { useFilteredTransactions } from "@/hooks/useTransactions";
import { useFilters } from "@/hooks/useFilters";
import TransactionList from "@/components/transactions/TransactionList";
import TransactionFiltersComponent from "@/components/transactions/TransactionFilters";
import TransactionForm from "@/components/transactions/TransactionForm";
import Modal from "@/components/shared/Modal";
import FAB from "@/components/layout/FAB";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

export default function TransactionsPage() {
    const { transactions, categories, settings, isLoading, addTransaction, updateTransaction, deleteTransaction } = useFinance();
    const { filters, sort, updateFilter, updateSort, resetFilters } = useFilters();
    const filteredTransactions = useFilteredTransactions(filters, sort);

    const [showAddModal, setShowAddModal] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<string | null>(null);
    const [deletingTransaction, setDeletingTransaction] = useState<string | null>(null);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Transactions</h1>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">
                    {filteredTransactions.length} of {transactions.length} transactions
                </span>
            </div>

            <TransactionFiltersComponent
                filters={filters}
                sort={sort}
                onFilterChange={updateFilter}
                onSortChange={updateSort}
                onReset={resetFilters}
            />

            <TransactionList
                transactions={filteredTransactions}
                categories={categories}
                currency={settings.currency}
                onEdit={(id) => setEditingTransaction(id)}
                onDelete={(id) => setDeletingTransaction(id)}
            />

            <FAB onClick={() => setShowAddModal(true)} />

            <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Transaction">
                <TransactionForm
                    categories={categories}
                    onSubmit={(data) => {
                        addTransaction(data);
                        setShowAddModal(false);
                    }}
                    onCancel={() => setShowAddModal(false)}
                />
            </Modal>

            {editingTransaction && (
                <Modal isOpen={!!editingTransaction} onClose={() => setEditingTransaction(null)} title="Edit Transaction">
                    <TransactionForm
                        categories={categories}
                        initialData={transactions.find((t) => t.id === editingTransaction)}
                        onSubmit={(data) => {
                            updateTransaction(editingTransaction, data);
                            setEditingTransaction(null);
                        }}
                        onCancel={() => setEditingTransaction(null)}
                    />
                </Modal>
            )}

            <ConfirmDialog
                isOpen={!!deletingTransaction}
                onClose={() => setDeletingTransaction(null)}
                onConfirm={() => deletingTransaction && deleteTransaction(deletingTransaction)}
                title="Delete Transaction"
                message="Are you sure you want to delete this transaction? This action cannot be undone."
                confirmText="Delete"
            />
        </div>
    );
}
