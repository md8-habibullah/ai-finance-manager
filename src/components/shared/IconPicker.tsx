"use client";

import { AVAILABLE_ICONS } from "@/utils/constants";

interface IconPickerProps {
    selectedIcon: string;
    onSelect: (icon: string) => void;
}

export default function IconPicker({ selectedIcon, onSelect }: IconPickerProps) {
    return (
        <div className="grid grid-cols-8 gap-2">
            {AVAILABLE_ICONS.map((icon) => (
                <button
                    key={icon}
                    type="button"
                    onClick={() => onSelect(icon)}
                    className={`flex h-10 w-10 items-center justify-center rounded-lg text-xl transition-colors ${selectedIcon === icon
                            ? "bg-blue-100 ring-2 ring-blue-500 dark:bg-blue-900"
                            : "hover:bg-zinc-100 dark:hover:bg-zinc-800"
                        }`}
                    aria-label={`Select ${icon} icon`}
                >
                    {icon}
                </button>
            ))}
        </div>
    );
}
