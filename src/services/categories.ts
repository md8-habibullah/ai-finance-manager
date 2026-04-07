import { Category, CategoryFormData } from "@/types/category";
import { generateId } from "@/utils/id";
import { loadFinanceData, saveFinanceData } from "./storage/localStorage";
import { createBackup } from "./storage/backup";

export function getAllCategories(): Category[] {
    const { data } = loadFinanceData();
    return data.categories;
}

export function getCategoryById(id: string): Category | undefined {
    const categories = getAllCategories();
    return categories.find((c) => c.id === id);
}

export function getCategoriesByType(type: "income" | "expense"): Category[] {
    const categories = getAllCategories();
    return categories.filter((c) => c.type === type);
}

export function createCategory(formData: CategoryFormData): Category {
    const { data } = loadFinanceData();

    const newCategory: Category = {
        ...formData,
        id: generateId(),
        isDefault: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };

    createBackup(data);
    data.categories.push(newCategory);
    saveFinanceData(data);

    return newCategory;
}

export function updateCategory(id: string, formData: Partial<CategoryFormData>): Category | null {
    const { data } = loadFinanceData();
    const index = data.categories.findIndex((c) => c.id === id);

    if (index === -1) return null;

    createBackup(data);
    data.categories[index] = {
        ...data.categories[index],
        ...formData,
        updatedAt: new Date().toISOString(),
    };

    saveFinanceData(data);
    return data.categories[index];
}

export function deleteCategory(id: string): boolean {
    const { data } = loadFinanceData();
    const index = data.categories.findIndex((c) => c.id === id);

    if (index === -1) return false;
    if (data.categories[index].isDefault) return false;

    createBackup(data);
    data.categories.splice(index, 1);
    saveFinanceData(data);

    return true;
}
