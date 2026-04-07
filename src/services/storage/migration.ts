import { FinanceData, CURRENT_SCHEMA_VERSION } from "./schema";

export function needsMigration(data: FinanceData): boolean {
    return data.version !== CURRENT_SCHEMA_VERSION;
}

export function migrateData(data: FinanceData): FinanceData {
    let migrated = { ...data };

    // Future migrations go here
    // Example: if (migrated.version === 1) { migrated = migrateV1ToV2(migrated); }

    migrated.version = CURRENT_SCHEMA_VERSION;
    return migrated;
}
