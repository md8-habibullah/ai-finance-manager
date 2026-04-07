export const STORAGE_KEY = "finance-manager-data";
export const BACKUP_KEY = "finance-manager-backups";

export const MAX_BACKUPS = 5;

export const CURRENCIES = [
    { code: "USD", symbol: "$", name: "US Dollar" },
    { code: "EUR", symbol: "€", name: "Euro" },
    { code: "GBP", symbol: "£", name: "British Pound" },
    { code: "BDT", symbol: "৳", name: "Bangladeshi Taka" },
    { code: "INR", symbol: "₹", name: "Indian Rupee" },
    { code: "JPY", symbol: "¥", name: "Japanese Yen" },
] as const;

export const DEFAULT_CURRENCY = "USD";

export const CATEGORY_COLORS = [
    "#3B82F6", "#EF4444", "#10B981", "#F59E0B", "#8B5CF6",
    "#EC4899", "#06B6D4", "#F97316", "#6366F1", "#14B8A6",
    "#84CC16", "#F43F5E", "#A855F7", "#0EA5E9", "#EAB308",
];

export const AVAILABLE_ICONS = [
    "🍔", "🚗", "🏠", "💡", "📱", "🎬", "👕", "💊", "📚", "🎮",
    "✈️", "🎁", "💰", "💵", "💳", "🏦", "📈", "📉", "🛒", "⛽",
    "🏥", "🎓", "🐕", "👶", "🍕", "☕", "🍺", "🎵", "💻", "🔧",
    "📦", "🎯", "❤️", "⭐", "🔔", "📧", "🏋️", "🎨", "🌟", "🔥",
];
