import { CURRENCIES, DEFAULT_CURRENCY } from "./constants";

export function formatCurrency(amountInCents: number, currencyCode: string = DEFAULT_CURRENCY): string {
    const currency = CURRENCIES.find((c) => c.code === currencyCode);
    const symbol = currency?.symbol ?? "$";
    const amount = amountInCents / 100;

    return `${symbol}${Math.abs(amount).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;
}

export function formatCurrencyWithSign(amountInCents: number, currencyCode: string = DEFAULT_CURRENCY): string {
    const formatted = formatCurrency(amountInCents, currencyCode);
    if (amountInCents < 0) {
        return `-${formatted}`;
    }
    return `+${formatted}`;
}

export function parseCurrencyInput(value: string): number {
    const cleaned = value.replace(/[^0-9.]/g, "");
    const amount = parseFloat(cleaned);
    if (isNaN(amount)) return 0;
    return Math.round(amount * 100);
}
