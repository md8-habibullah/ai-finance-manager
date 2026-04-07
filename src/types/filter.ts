export interface TransactionFilters {
    search: string;
    type: "all" | "income" | "expense";
    categoryId: string;
    dateFrom: string;
    dateTo: string;
    amountMin: number;
    amountMax: number;
}

export type SortField = "date" | "amount" | "description";
export type SortOrder = "asc" | "desc";

export interface SortOptions {
    field: SortField;
    order: SortOrder;
}

export const DEFAULT_FILTERS: TransactionFilters = {
    search: "",
    type: "all",
    categoryId: "",
    dateFrom: "",
    dateTo: "",
    amountMin: 0,
    amountMax: 0,
};

export const DEFAULT_SORT: SortOptions = {
    field: "date",
    order: "desc",
};
