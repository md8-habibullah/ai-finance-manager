export function formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

export function formatDateShort(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
    });
}

export function formatDateTime(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

export function toISODate(date: Date): string {
    return date.toISOString().split("T")[0];
}

export function getStartOfMonth(date: Date): string {
    return toISODate(new Date(date.getFullYear(), date.getMonth(), 1));
}

export function getEndOfMonth(date: Date): string {
    return toISODate(new Date(date.getFullYear(), date.getMonth() + 1, 0));
}

export function getLast7Days(): string {
    const date = new Date();
    date.setDate(date.getDate() - 7);
    return toISODate(date);
}

export function getLast30Days(): string {
    const date = new Date();
    date.setDate(date.getDate() - 30);
    return toISODate(date);
}

export function getLast12Months(): string {
    const date = new Date();
    date.setMonth(date.getMonth() - 12);
    return toISODate(date);
}
