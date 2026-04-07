"use client";

import { useEffect, useRef, useCallback } from "react";

interface UseGlobalShortcutsOptions {
    onNewTransaction?: () => void;
    onNewIncome?: () => void;
    onNewExpense?: () => void;
}

export function useGlobalShortcuts({ onNewTransaction, onNewIncome, onNewExpense }: UseGlobalShortcutsOptions) {
    const optionsRef = useRef({ onNewTransaction, onNewIncome, onNewExpense });

    useEffect(() => {
        optionsRef.current = { onNewTransaction, onNewIncome, onNewExpense };
    }, [onNewTransaction, onNewIncome, onNewExpense]);

    const handleKeyDown = useCallback((e: KeyboardEvent) => {
        // Ignore if user is typing in an input, textarea, or contenteditable
        const target = e.target as HTMLElement;
        const isTyping =
            target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable;

        if (isTyping) return;

        // Ignore if any modifier keys are pressed (Shift, Ctrl, Meta, Alt)
        if (e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;

        const key = e.key.toLowerCase();
        const { onNewTransaction, onNewIncome, onNewExpense } = optionsRef.current;

        if (key === "n" && onNewTransaction) {
            e.preventDefault();
            onNewTransaction();
        } else if (key === "i" && onNewIncome) {
            e.preventDefault();
            onNewIncome();
        } else if (key === "e" && onNewExpense) {
            e.preventDefault();
            onNewExpense();
        }
    }, []);

    useEffect(() => {
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [handleKeyDown]);
}
