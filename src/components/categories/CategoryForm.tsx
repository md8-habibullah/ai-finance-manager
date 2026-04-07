"use client";

import { CategoryFormData } from "@/types/category";
import { CATEGORY_COLORS, AVAILABLE_ICONS } from "@/utils/constants";
import { useState } from "react";

interface CategoryFormProps {
    initialData?: CategoryFormData & { icon?: string };
    onSubmit: (data: CategoryFormData & { icon: string }) => void;
    onCancel: () => void;
}

export default function CategoryForm({ initialData, onSubmit, onCancel }: CategoryFormProps) {
    const [name, setName] = useState(initialData?.name || "");
    const [type, setType] = useState<"income" | "expense">(initialData?.type || "expense");
    const [color, setColor] = useState(initialData?.color || CATEGORY_COLORS[0]);
    const [icon, setIcon] = useState(initialData?.icon || AVAILABLE_ICONS[0]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name) return;

        onSubmit({
            name,
            type,
            color,
            icon,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                    placeholder="Category name"
                    required
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Type</label>
                <div className="flex gap-2">
                    <button
                        type="button"
                        onClick={() => setType("expense")}
                        className={`flex-1 rounded-lg px-4 py-2 font-medium transition-colors ${type === "expense"
                                ? "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200"
                                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                            }`}
                    >
                        Expense
                    </button>
                    <button
                        type="button"
                        onClick={() => setType("income")}
                        className={`flex-1 rounded-lg px-4 py-2 font-medium transition-colors ${type === "income"
                                ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200"
                                : "bg-zinc-100 text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400"
                            }`}
                    >
                        Income
                    </button>
                </div>
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Color</label>
                <div className="flex flex-wrap gap-2">
                    {CATEGORY_COLORS.map((c) => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => setColor(c)}
                            className={`h-8 w-8 rounded-full transition-transform ${color === c ? "ring-2 ring-offset-2 ring-zinc-400 scale-110" : ""
                                }`}
                            style={{ backgroundColor: c }}
                            aria-label={`Select color ${c}`}
                        />
                    ))}
                </div>
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Icon</label>
                <div className="grid grid-cols-8 gap-2">
                    {AVAILABLE_ICONS.map((i) => (
                        <button
                            key={i}
                            type="button"
                            onClick={() => setIcon(i)}
                            className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-colors ${icon === i
                                    ? "bg-blue-100 ring-2 ring-blue-500 dark:bg-blue-900"
                                    : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                }`}
                            aria-label={`Select ${i} icon`}
                        >
                            {i}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex justify-end gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="rounded-lg border border-zinc-300 px-4 py-2 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    {initialData ? "Update" : "Add"} Category
                </button>
            </div>
        </form>
    );
}
