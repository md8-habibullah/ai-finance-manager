export interface Category {
    id: string;
    name: string;
    type: "income" | "expense";
    color: string; // Hex color code
    icon: string; // Icon identifier
    isDefault: boolean;
    createdAt: string;
    updatedAt: string;
}

export type CategoryFormData = Omit<Category, "id" | "createdAt" | "updatedAt" | "isDefault">;
