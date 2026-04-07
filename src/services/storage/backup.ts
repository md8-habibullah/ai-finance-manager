import { FinanceData, Backup } from "./schema";
import { saveBackups, loadBackups } from "./localStorage";

const MAX_BACKUPS = 5;

export function createBackup(data: FinanceData): Backup {
    const backup: Backup = {
        timestamp: new Date().toISOString(),
        data: JSON.parse(JSON.stringify(data)),
    };

    const backups = loadBackups();
    backups.push(backup);

    // Keep only the last MAX_BACKUPS
    if (backups.length > MAX_BACKUPS) {
        backups.splice(0, backups.length - MAX_BACKUPS);
    }

    saveBackups(backups);
    return backup;
}

export function getBackups(): Backup[] {
    return loadBackups();
}

export function restoreBackup(backup: Backup): FinanceData {
    return JSON.parse(JSON.stringify(backup.data));
}

export function clearBackups(): void {
    saveBackups([]);
}
