"use client";

import { useState, useRef } from "react";
import { ImportResult } from "@/types/importExport";
import { importFromJSON, importFromCSV } from "@/services/importExport";

interface ImportPanelProps {
    onImportComplete: (result: ImportResult) => void;
}

export default function ImportPanel({ onImportComplete }: ImportPanelProps) {
    const [isDragging, setIsDragging] = useState(false);
    const [isImporting, setIsImporting] = useState(false);
    const [result, setResult] = useState<ImportResult | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = async (file: File) => {
        setIsImporting(true);
        setResult(null);

        const content = await file.text();
        let importResult: ImportResult;

        if (file.name.endsWith(".json")) {
            importResult = importFromJSON(content);
        } else if (file.name.endsWith(".csv")) {
            importResult = importFromCSV(content);
        } else {
            importResult = {
                success: false,
                imported: 0,
                skipped: 0,
                duplicates: [],
                errors: [{ row: 0, message: "Unsupported file format. Use JSON or CSV." }],
            };
        }

        setResult(importResult);
        onImportComplete(importResult);
        setIsImporting(false);
    };

    const handleDrop = async (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) await handleFile(file);
    };

    const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) await handleFile(file);
    };

    return (
        <div className="rounded-xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
            <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-zinc-100">Import Data</h3>

            <div
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`flex flex-col items-center justify-center rounded-lg border-2 border-dashed p-8 text-center transition-colors ${isDragging
                        ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
                        : "border-zinc-300 dark:border-zinc-700"
                    }`}
            >
                <span className="mb-2 text-4xl">📂</span>
                <p className="mb-2 text-zinc-600 dark:text-zinc-400">
                    Drag and drop a JSON or CSV file here
                </p>
                <p className="mb-4 text-sm text-zinc-500 dark:text-zinc-400">or</p>
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                >
                    Browse Files
                </button>
                <input
                    ref={fileInputRef}
                    type="file"
                    accept=".json,.csv"
                    onChange={handleFileInput}
                    className="hidden"
                />
            </div>

            {isImporting && (
                <p className="mt-4 text-center text-zinc-500 dark:text-zinc-400">Importing...</p>
            )}

            {result && (
                <div className={`mt-4 rounded-lg p-4 ${result.success ? "bg-green-50 dark:bg-green-900/20" : "bg-red-50 dark:bg-red-900/20"}`}>
                    <h4 className={`font-semibold ${result.success ? "text-green-700 dark:text-green-300" : "text-red-700 dark:text-red-300"}`}>
                        {result.success ? "Import Complete" : "Import Failed"}
                    </h4>
                    <div className="mt-2 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
                        <p>Imported: {result.imported}</p>
                        <p>Skipped (duplicates): {result.skipped}</p>
                        {result.errors.length > 0 && (
                            <div>
                                <p>Errors:</p>
                                <ul className="ml-4 list-disc">
                                    {result.errors.slice(0, 5).map((err, i) => (
                                        <li key={i}>Row {err.row}: {err.message}</li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
