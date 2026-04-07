import { Category } from "@/types/category";
import { CATEGORY_COLORS, AVAILABLE_ICONS } from "@/utils/constants";

export const DEFAULT_CATEGORIES: Omit<Category, "id" | "createdAt" | "updatedAt">[] = [
    // Expense categories
    { name: "Food & Dining", type: "expense", color: CATEGORY_COLORS[0], icon: AVAILABLE_ICONS[0], isDefault: true },
    { name: "Transportation", type: "expense", color: CATEGORY_COLORS[1], icon: AVAILABLE_ICONS[1], isDefault: true },
    { name: "Housing", type: "expense", color: CATEGORY_COLORS[2], icon: AVAILABLE_ICONS[2], isDefault: true },
    { name: "Utilities", type: "expense", color: CATEGORY_COLORS[3], icon: AVAILABLE_ICONS[3], isDefault: true },
    { name: "Entertainment", type: "expense", color: CATEGORY_COLORS[4], icon: AVAILABLE_ICONS[5], isDefault: true },
    { name: "Shopping", type: "expense", color: CATEGORY_COLORS[5], icon: AVAILABLE_ICONS[6], isDefault: true },
    { name: "Healthcare", type: "expense", color: CATEGORY_COLORS[6], icon: AVAILABLE_ICONS[7], isDefault: true },
    { name: "Education", type: "expense", color: CATEGORY_COLORS[7], icon: AVAILABLE_ICONS[8], isDefault: true },
    // Income categories
    { name: "Salary", type: "income", color: CATEGORY_COLORS[8], icon: AVAILABLE_ICONS[10], isDefault: true },
    { name: "Freelance", type: "income", color: CATEGORY_COLORS[9], icon: AVAILABLE_ICONS[11], isDefault: true },
    { name: "Investments", type: "income", color: CATEGORY_COLORS[10], icon: AVAILABLE_ICONS[12], isDefault: true },
    { name: "Other Income", type: "income", color: CATEGORY_COLORS[11], icon: AVAILABLE_ICONS[13], isDefault: true },
];
