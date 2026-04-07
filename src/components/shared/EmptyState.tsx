"use client";

import { ReactNode } from "react";

interface EmptyStateProps {
    icon?: string;
    title: string;
    description?: string;
    action?: ReactNode;
}

export default function EmptyState({
    icon = "📭",
    title,
    description,
    action,
}: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <span className="mb-4 text-6xl">{icon}</span>
            <h3 className="mb-2 text-lg font-medium text-zinc-900 dark:text-zinc-100">
                {title}
            </h3>
            {description && (
                <p className="mb-4 max-w-sm text-zinc-500 dark:text-zinc-400">
                    {description}
                </p>
            )}
            {action}
        </div>
    );
}
