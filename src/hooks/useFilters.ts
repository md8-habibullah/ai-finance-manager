"use client";

import { useState, useCallback } from "react";
import { TransactionFilters, SortOptions, DEFAULT_FILTERS, DEFAULT_SORT } from "@/types/filter";

export function useFilters() {
    const [filters, setFilters] = useState<TransactionFilters>(DEFAULT_FILTERS);
    const [sort, setSort] = useState<SortOptions>(DEFAULT_SORT);

    const updateFilter = useCallback((key: keyof TransactionFilters, value: string | number) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    }, []);

    const updateSort = useCallback((field: SortOptions["field"]) => {
        setSort((prev) => ({
            field,
            order: prev.field === field && prev.order === "asc" ? "desc" : "asc",
        }));
    }, []);

    const resetFilters = useCallback(() => {
        setFilters(DEFAULT_FILTERS);
        setSort(DEFAULT_SORT);
    }, []);

    return {
        filters,
        sort,
        updateFilter,
        updateSort,
        resetFilters,
    };
}
