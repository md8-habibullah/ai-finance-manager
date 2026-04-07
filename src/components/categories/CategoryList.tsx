"use client";

import { Category } from "@/types/category";
import CategoryItem from "./CategoryItem";
import EmptyState from "@/components/shared/EmptyState";

interface CategoryListProps {
    categories: Category[];
    transactionCounts?: Record<string, number>;
    onEdit?: (id: string) => void;
    onDelete?: (id: string) => void;
}

export default function CategoryList({ categories, transactionCounts, onEdit, onDelete }: CategoryListProps) {
    if (categories.length === 0) {
        return (
            <EmptyState
                icon="🏷️"
                title="No categories found"
                description="Add a new category to get started."
            />
        );
    }

    const incomeCategories = categories.filter((c) => c.type === "income");
    const expenseCategories = categories.filter((c) => c.type === "expense");

    return (
        <div className="space-y-6">
            {expenseCategories.length > 0 && (
                <div>
                    <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Expense Categories</h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {expenseCategories.map((category) => (
                            <CategoryItem
                                key={category.id}
                                category={category}
                                transactionCount={transactionCounts?.[category.id] || 0}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                </div>
            )}
            {incomeCategories.length > 0 && (
                <div>
                    <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Income Categories</h3>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {incomeCategories.map((category) => (
                            <CategoryItem
                                key={category.id}
                                category={category}
                                transactionCount={transactionCounts?.[category.id] || 0}
                                onEdit={onEdit}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
