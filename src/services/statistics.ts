import { Transaction } from "@/types/transaction";
import { Category } from "@/types/category";

export interface DashboardStats {
    totalIncome: number;
    totalExpenses: number;
    balance: number;
    recentTransactions: Transaction[];
    categoryBreakdown: CategoryBreakdown[];
    monthlyTrend: MonthlyTrend[];
}

export interface CategoryBreakdown {
    categoryId: string;
    categoryName: string;
    color: string;
    amount: number;
    percentage: number;
}

export interface MonthlyTrend {
    month: string;
    income: number;
    expenses: number;
}

export function calculateDashboardStats(
    transactions: Transaction[],
    categories: Category[]
): DashboardStats {
    const totalIncome = transactions
        .filter((t) => t.type === "income")
        .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
        .filter((t) => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

    const balance = totalIncome - totalExpenses;

    const recentTransactions = [...transactions]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);

    const categoryBreakdown = calculateCategoryBreakdown(transactions, categories);
    const monthlyTrend = calculateMonthlyTrend(transactions);

    return {
        totalIncome,
        totalExpenses,
        balance,
        recentTransactions,
        categoryBreakdown,
        monthlyTrend,
    };
}

function calculateCategoryBreakdown(
    transactions: Transaction[],
    categories: Category[]
): CategoryBreakdown[] {
    const expenses = transactions.filter((t) => t.type === "expense");
    const totalExpenses = expenses.reduce((sum, t) => sum + t.amount, 0);

    const categoryMap = new Map(categories.map((c) => [c.id, c]));

    const amountsByCategory = new Map<string, number>();
    expenses.forEach((t) => {
        const current = amountsByCategory.get(t.categoryId) || 0;
        amountsByCategory.set(t.categoryId, current + t.amount);
    });

    return Array.from(amountsByCategory.entries())
        .map(([categoryId, amount]) => {
            const category = categoryMap.get(categoryId);
            return {
                categoryId,
                categoryName: category?.name || "Unknown",
                color: category?.color || "#888888",
                amount,
                percentage: totalExpenses > 0 ? (amount / totalExpenses) * 100 : 0,
            };
        })
        .sort((a, b) => b.amount - a.amount)
        .slice(0, 8);
}

function calculateMonthlyTrend(transactions: Transaction[]): MonthlyTrend[] {
    const monthlyData = new Map<string, { income: number; expenses: number }>();

    transactions.forEach((t) => {
        const date = new Date(t.date);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
        const current = monthlyData.get(monthKey) || { income: 0, expenses: 0 };

        if (t.type === "income") {
            current.income += t.amount;
        } else {
            current.expenses += t.amount;
        }

        monthlyData.set(monthKey, current);
    });

    return Array.from(monthlyData.entries())
        .sort(([a], [b]) => a.localeCompare(b))
        .slice(-6)
        .map(([month, data]) => ({
            month,
            income: data.income,
            expenses: data.expenses,
        }));
}
