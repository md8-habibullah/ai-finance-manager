"use client";

import { useFinance } from "@/context/FinanceContext";
import { calculateDashboardStats } from "@/services/statistics";
import SummaryCards from "@/components/dashboard/SummaryCards";
import CategoryBreakdown from "@/components/dashboard/CategoryBreakdown";
import TrendChart from "@/components/dashboard/TrendChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import EmptyState from "@/components/shared/EmptyState";
import FAB from "@/components/layout/FAB";
import Modal from "@/components/shared/Modal";
import TransactionForm from "@/components/transactions/TransactionForm";
import Link from "next/link";
import { useState } from "react";
import { useGlobalShortcuts } from "@/hooks/useGlobalShortcuts";

const quickActions = [
  { href: "/transactions", icon: "💳", label: "View All Transactions", color: "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400" },
  { href: "/categories", icon: "🏷️", label: "Manage Categories", color: "bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400" },
  { href: "/import-export", icon: "📁", label: "Import / Export", color: "bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-400" },
];

export default function DashboardPage() {
  const { transactions, categories, settings, isLoading, addTransaction } = useFinance();
  const [showAddModal, setShowAddModal] = useState(false);
  const [initialType, setInitialType] = useState<"income" | "expense">("expense");

  const openModal = (type?: "income" | "expense") => {
    setInitialType(type || "expense");
    setShowAddModal(true);
  };

  useGlobalShortcuts({
    onNewTransaction: () => openModal(),
    onNewIncome: () => openModal("income"),
    onNewExpense: () => openModal("expense"),
  });

  const stats = calculateDashboardStats(transactions, categories);

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (transactions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <EmptyState
          icon="💰"
          title="Welcome to Finance Manager"
          description="Start tracking your finances by adding your first transaction."
          action={
            <button
              onClick={() => openModal()}
              className="rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Add First Transaction
            </button>
          }
        />
        <FAB onClick={() => openModal()} />
        <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Transaction">
          <TransactionForm
            categories={categories}
            initialData={{ type: initialType, amount: 0, categoryId: "", description: "", date: new Date().toISOString().split("T")[0] }}
            onSubmit={(data) => {
              addTransaction(data);
              setShowAddModal(false);
            }}
            onCancel={() => setShowAddModal(false)}
          />
        </Modal>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <SummaryCards
        totalIncome={stats.totalIncome}
        totalExpenses={stats.totalExpenses}
        balance={stats.balance}
        currency={settings.currency}
      />

      {/* Quick Actions */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {quickActions.map((action) => (
          <Link
            key={action.href}
            href={action.href}
            className={`flex items-center gap-3 rounded-xl p-4 transition-shadow hover:shadow-md ${action.color}`}
          >
            <span className="text-2xl">{action.icon}</span>
            <span className="font-medium">{action.label}</span>
          </Link>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <TrendChart trends={stats.monthlyTrend} currency={settings.currency} />
        <CategoryBreakdown breakdown={stats.categoryBreakdown} currency={settings.currency} />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions
        transactions={stats.recentTransactions}
        categories={categories}
        currency={settings.currency}
      />

      {/* FAB */}
      <FAB onClick={() => openModal()} />

      {/* Add Transaction Modal */}
      <Modal isOpen={showAddModal} onClose={() => setShowAddModal(false)} title="Add Transaction">
        <TransactionForm
          categories={categories}
          initialData={{ type: initialType, amount: 0, categoryId: "", description: "", date: new Date().toISOString().split("T")[0] }}
          onSubmit={(data) => {
            addTransaction(data);
            setShowAddModal(false);
          }}
          onCancel={() => setShowAddModal(false)}
        />
      </Modal>
    </div>
  );
}
