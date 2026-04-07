"use client";

interface ConfirmDialogProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    variant?: "danger" | "warning";
}

export default function ConfirmDialog({
    isOpen,
    onClose,
    onConfirm,
    title,
    message,
    confirmText = "Confirm",
    cancelText = "Cancel",
    variant = "danger",
}: ConfirmDialogProps) {
    if (!isOpen) return null;

    const confirmButtonStyles =
        variant === "danger"
            ? "bg-red-600 hover:bg-red-700 focus:ring-red-500"
            : "bg-yellow-600 hover:bg-yellow-700 focus:ring-yellow-500";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div
                className="absolute inset-0 bg-black/50"
                onClick={onClose}
                aria-hidden="true"
            />
            <div className="relative z-10 w-full max-w-md rounded-lg bg-white p-6 shadow-xl dark:bg-zinc-900">
                <h3 className="mb-2 text-lg font-semibold text-zinc-900 dark:text-zinc-100">
                    {title}
                </h3>
                <p className="mb-6 text-zinc-600 dark:text-zinc-400">{message}</p>
                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="rounded-lg border border-zinc-300 px-4 py-2 text-zinc-700 hover:bg-zinc-100 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800"
                    >
                        {cancelText}
                    </button>
                    <button
                        onClick={() => {
                            onConfirm();
                            onClose();
                        }}
                        className={`rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 ${confirmButtonStyles}`}
                    >
                        {confirmText}
                    </button>
                </div>
            </div>
        </div>
    );
}
