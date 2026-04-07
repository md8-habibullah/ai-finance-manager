export function parseCSV(content: string): string[][] {
    const lines = content.trim().split("\n");
    return lines.map((line) => parseCSVLine(line));
}

export function generateCSV(headers: string[], rows: string[][]): string {
    const headerRow = headers.map((h) => escapeCSV(h)).join(",");
    const dataRows = rows.map((row) => row.map((cell) => escapeCSV(cell)).join(","));
    return [headerRow, ...dataRows].join("\n");
}

function parseCSVLine(line: string): string[] {
    const result: string[] = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
            if (inQuotes && line[i + 1] === '"') {
                current += '"';
                i++;
            } else {
                inQuotes = !inQuotes;
            }
        } else if (char === "," && !inQuotes) {
            result.push(current.trim());
            current = "";
        } else {
            current += char;
        }
    }
    result.push(current.trim());
    return result;
}

function escapeCSV(value: string): string {
    if (value.includes(",") || value.includes('"') || value.includes("\n")) {
        return `"${value.replace(/"/g, '""')}"`;
    }
    return value;
}
