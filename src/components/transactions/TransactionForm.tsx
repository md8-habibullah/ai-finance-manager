"use client";

import { TransactionFormData } from "@/types/transaction";
import { Category } from "@/types/category";
import { useState, useEffect } from "react";

interface TransactionFormProps {
    categories: Category[];
    initialData?: TransactionFormData;
    onSubmit: (data: TransactionFormData) => void;
    onCancel: () => void;
}

export default function TransactionForm({ categories, initialData, onSubmit, onCancel }: TransactionFormProps) {
    const [type, setType] = useState<"income" | "expense">(initialData?.type || "expense");
    const [amount, setAmount] = useState(initialData?.amount && initialData.amount > 0 ? (initialData.amount / 100).toString() : "");
    const [categoryId, setCategoryId] = useState(initialData?.categoryId || "");
    const [description, setDescription] = useState(initialData?.description || "");
    const [date, setDate] = useState(initialData?.date || new Date().toISOString().split("T")[0]);
    const [tags, setTags] = useState(initialData?.tags?.join(", ") || "");

    const filteredCategories = categories.filter((c) => c.type === type);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount || !categoryId || !description || !date) return;

        onSubmit({
            type,
            amount: Math.round(parseFloat(amount) * 100),
            categoryId,
            description,
            date,
            tags: tags ? tags.split(",").map((t) => t.trim()).filter(Boolean) : undefined,
        });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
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

            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Amount</label>
                <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                    placeholder="0.00"
                    required
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Category</label>
                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                    required
                >
                    <option value="">Select a category</option>
                    {filteredCategories.map((c) => (
                        <option key={c.id} value={c.id}>{c.icon} {c.name}</option>
                    ))}
                </select>
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Description</label>
                <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                    placeholder="Enter description"
                    required
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Date</label>
                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                    required
                />
            </div>

            <div>
                <label className="mb-1 block text-sm font-medium text-zinc-700 dark:text-zinc-300">Tags (comma separated)</label>
                <input
                    type="text"
                    value={tags}
                    onChange={(e) => setTags(e.target.value)}
                    className="w-full rounded-lg border border-zinc-300 px-3 py-2 dark:border-zinc-600 dark:bg-zinc-800"
                    placeholder="optional, tag1, tag2"
                />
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
                    {initialData ? "Update" : "Add"} Transaction
                </button>
            </div>
        </form>
    );
}
