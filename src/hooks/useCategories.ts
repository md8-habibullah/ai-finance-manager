"use client";

import { useFinance } from "@/context/FinanceContext";
import { Category, CategoryFormData } from "@/types/category";

export function useCategories() {
    const { categories, addCategory, updateCategory, deleteCategory } = useFinance();

    const getCategoryById = (id: string): Category | undefined => {
        return categories.find((c) => c.id === id);
    };

    const getCategoriesByType = (type: "income" | "expense"): Category[] => {
        return categories.filter((c) => c.type === type);
    };

    return {
        categories,
        addCategory,
        updateCategory,
        deleteCategory,
        getCategoryById,
        getCategoriesByType,
    };
}
