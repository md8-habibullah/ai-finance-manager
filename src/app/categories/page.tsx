"use client";

import { useState } from "react";
import { useFinance } from "@/context/FinanceContext";
import { useCategories } from "@/hooks/useCategories";
import CategoryList from "@/components/categories/CategoryList";
import CategoryForm from "@/components/categories/CategoryForm";
import Modal from "@/components/shared/Modal";
import FAB from "@/components/layout/FAB";
import ConfirmDialog from "@/components/shared/ConfirmDialog";
import LoadingSpinner from "@/components/shared/LoadingSpinner";

export default function CategoriesPage() {
    const { categories, transactions, isLoading, addCategory, updateCategory, deleteCategory, seedDefaultCategories } = useFinance();
    const [showAddModal, setShowAddModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState<string | null>(null);
    const [deletingCategory, setDeletingCategory] = useState<string | null>(null);

    const transactionCounts = transactions.reduce((acc, tx) => {
        acc[tx.categoryId] = (acc[tx.categoryId] || 0) + 1;
        return acc;
    }, {} as Record<string, number>);

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">Categories</h1>
                <button
                    onClick={() => {
                        if (confirm("Restore default categories? This will add default categories if they don't exist.")) {
                            seedDefaultCategories();
                        }
                    }}
                    className="rounded-lg border border-zinc-300 px-4 py-2 text-sm text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                    Restore Defaults
                </button>
            </div>

            <CategoryList
                categories={categories}
                transactionCounts={transactionCounts}
                onEdit={(id) => setEditingCategory(id)}
                onDelete={(id) => setDeletingCategory(id)}
            />

            <FAB onClick={() => setShowAddModal(true)} />

            <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Category">
                <CategoryForm
                    onSubmit={(data) => {
                        addCategory(data);
                        setShowAddModal(false);
                    }}
                    onCancel={() => setShowAddModal(false)}
                />
            </Modal>

            {editingCategory && (
                <Modal isOpen={!!editingCategory} onClose={() => setEditingCategory(null)} title="Edit Category">
                    <CategoryForm
                        initialData={categories.find((c) => c.id === editingCategory)}
                        onSubmit={(data) => {
                            updateCategory(editingCategory, data);
                            setEditingCategory(null);
                        }}
                        onCancel={() => setEditingCategory(null)}
                    />
                </Modal>
            )}

            <ConfirmDialog
                isOpen={!!deletingCategory}
                onClose={() => setDeletingCategory(null)}
                onConfirm={() => deletingCategory && deleteCategory(deletingCategory)}
                title="Delete Category"
                message="Are you sure you want to delete this category? Transactions using this category will not be deleted."
                confirmText="Delete"
            />
        </div>
    );
}
