"use client";

interface FABProps {
    onClick: () => void;
    label?: string;
}

export default function FAB({ onClick, label = "Add Transaction" }: FABProps) {
    return (
        <button
            onClick={onClick}
            className="group fixed bottom-20 right-4 z-40 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/30 transition-all duration-200 hover:h-18 hover:w-18 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/40 active:scale-95 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 md:bottom-8"
            aria-label={label}
        >
            <svg
                className="h-8 w-8 transition-transform duration-200 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                strokeLinecap="round"
            >
                <path d="M12 5v14M5 12h14" />
            </svg>
        </button>
    );
}
