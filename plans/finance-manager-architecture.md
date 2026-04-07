# Personal Finance Manager - Architecture Plan

## Project Overview

A production-ready Next.js personal finance manager using the App Router, with LocalStorage as the exclusive data persistence layer. Built with TypeScript, Tailwind CSS, and optimized for speed and accessibility.

---

## Project Structure

```
finance-manager/
├── public/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── layout.tsx                    # Root layout with providers
│   │   ├── page.tsx                      # Dashboard (home)
│   │   ├── transactions/
│   │   │   └── page.tsx                  # Transaction list with filters
│   │   ├── categories/
│   │   │   └── page.tsx                  # Category management
│   │   ├── import-export/
│   │   │   └── page.tsx                  # CSV/JSON import/export
│   │   └── globals.css                   # Tailwind imports + custom styles
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx                # App header with navigation
│   │   │   ├── Sidebar.tsx               # Desktop sidebar navigation
│   │   │   ├── MobileNav.tsx             # Mobile bottom navigation
│   │   │   └── FAB.tsx                   # Floating Action Button
│   │   │
│   │   ├── dashboard/
│   │   │   ├── SummaryCards.tsx          # Income/expense/balance cards
│   │   │   ├── CategoryBreakdown.tsx     # Pie/bar chart by category
│   │   │   ├── TrendChart.tsx            # Simple line chart for trends
│   │   │   └── RecentTransactions.tsx    # Last 5 transactions
│   │   │
│   │   ├── transactions/
│   │   │   ├── TransactionList.tsx       # Scrollable transaction list
│   │   │   ├── TransactionItem.tsx       # Single transaction row/card
│   │   │   ├── TransactionForm.tsx       # Create/edit transaction form
│   │   │   ├── TransactionFilters.tsx    # Date, amount, category filters
│   │   │   └── TransactionSort.tsx       # Sort controls
│   │   │
│   │   ├── categories/
│   │   │   ├── CategoryList.tsx          # Category grid/list
│   │   │   ├── CategoryItem.tsx          # Single category card
│   │   │   └── CategoryForm.tsx          # Create/edit category form
│   │   │
│   │   ├── import-export/
│   │   │   ├── ImportPanel.tsx           # File upload + validation UI
│   │   │   ├── ExportPanel.tsx           # Export format selection
│   │   │   └── DuplicateReview.tsx       # Duplicate detection review
│   │   │
│   │   ├── shared/
│   │   │   ├── Modal.tsx                 # Reusable modal dialog
│   │   │   ├── Toast.tsx                 # Toast notification system
│   │   │   ├── ToastContainer.tsx        # Toast positioning container
│   │   │   ├── ConfirmDialog.tsx         # Confirmation dialog
│   │   │   ├── EmptyState.tsx            # Empty state placeholder
│   │   │   ├── LoadingSpinner.tsx        # Loading indicator
│   │   │   └── IconPicker.tsx            # Icon selection component
│   │   │
│   │   └── charts/
│   │       ├── BarChart.tsx              # Lightweight SVG bar chart
│   │       ├── LineChart.tsx             # Lightweight SVG line chart
│   │       └── DonutChart.tsx            # Lightweight SVG donut chart
│   │
│   ├── hooks/
│   │   ├── useTransactions.ts            # Transaction CRUD hooks
│   │   ├── useCategories.ts              # Category CRUD hooks
│   │   ├── useFilters.ts                 # Filter state management
│   │   ├── useToast.ts                   # Toast notification hook
│   │   ├── useKeyboardShortcuts.ts       # Keyboard navigation hook
│   │   └── useLocalStorage.ts            # Raw LocalStorage hook
│   │
│   ├── context/
│   │   ├── FinanceContext.tsx            # Main app context provider
│   │   └── ToastContext.tsx              # Toast notification context
│   │
│   ├── services/
│   │   ├── storage/
│   │   │   ├── localStorage.ts           # LocalStorage wrapper with error handling
│   │   │   ├── schema.ts                 # Data schema definitions
│   │   │   ├── validator.ts              # Schema validation utilities
│   │   │   ├── backup.ts                 # Automatic backup service
│   │   │   └── migration.ts              # Schema migration service
│   │   │
│   │   ├── transactions.ts               # Transaction CRUD operations
│   │   ├── categories.ts                 # Category CRUD operations
│   │   ├── importExport.ts               # CSV/JSON import/export logic
│   │   ├── duplicateDetector.ts          # Duplicate detection algorithm
│   │   └── statistics.ts                 # Dashboard statistics calculations
│   │
│   ├── types/
│   │   ├── transaction.ts                # Transaction type definitions
│   │   ├── category.ts                   # Category type definitions
│   │   ├── filter.ts                     # Filter type definitions
│   │   ├── importExport.ts               # Import/export type definitions
│   │   └── index.ts                      # Re-export all types
│   │
│   ├── utils/
│   │   ├── date.ts                       # Date formatting utilities
│   │   ├── currency.ts                   # Currency formatting utilities
│   │   ├── csv.ts                        # CSV parsing/generation
│   │   ├── json.ts                       # JSON utilities
│   │   ├── id.ts                         # ID generation utilities
│   │   └── constants.ts                  # App-wide constants
│   │
│   └── config/
│       ├── defaultCategories.ts          # Default category seed data
│       └── icons.ts                      # Available icon definitions
│
├── next.config.ts                        # Next.js configuration
├── tailwind.config.ts                    # Tailwind CSS configuration
├── tsconfig.json                         # TypeScript configuration
├── package.json                          # Dependencies
└── README.md                             # Setup instructions
```

---

## Data Models

### Transaction

```typescript
interface Transaction {
  id: string; // UUID v4
  type: "income" | "expense";
  amount: number; // Stored in cents to avoid float issues
  categoryId: string; // Reference to category
  description: string;
  date: string; // ISO 8601 date string
  createdAt: string; // ISO 8601 timestamp
  updatedAt: string; // ISO 8601 timestamp
  tags?: string[]; // Optional tags
}
```

### Category

```typescript
interface Category {
  id: string; // UUID v4
  name: string;
  type: "income" | "expense";
  color: string; // Hex color code
  icon: string; // Icon identifier
  isDefault: boolean; // Built-in vs user-created
  createdAt: string;
  updatedAt: string;
}
```

### LocalStorage Schema

```typescript
interface FinanceData {
  version: number; // Schema version for migrations
  transactions: Transaction[];
  categories: Category[];
  backups: Backup[]; // Automatic backups
  settings: AppSettings;
}

interface Backup {
  timestamp: string;
  data: FinanceData; // Snapshot at time of backup
}

interface AppSettings {
  currency: string; // ISO currency code
  theme: "light" | "dark" | "system";
  lastBackup: string; // ISO 8601 timestamp
}
```

---

## Data Service Layer Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      Application Layer                       │
│  (Components, Hooks, Context)                                │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Service Layer                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │ transactions │  │ categories   │  │  importExport    │   │
│  │   service    │  │   service    │  │    service       │   │
│  └──────────────┘  └──────────────┘  └──────────────────┘   │
│                              │                                │
│              ┌───────────────▼───────────────┐               │
│              │     Validation & Sanitization │               │
│              └───────────────┬───────────────┘               │
└──────────────────────────────┼───────────────────────────────┘
                               │
                               ▼
┌─────────────────────────────────────────────────────────────┐
│                   Storage Layer                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐   │
│  │   Schema     │  │   Backup     │  │   Migration      │   │
│  │  Validator   │  │   Service    │  │   Service        │   │
│  └──────────────┘  └──────────────┘  └──────────────────┘   │
│                              │                                │
│              ┌───────────────▼───────────────┐               │
│              │    LocalStorage Wrapper       │               │
│              │  (try/catch, quota handling)  │               │
│              └───────────────────────────────┘               │
└─────────────────────────────────────────────────────────────┘
```

---

## State Management Flow

```mermaid
flowchart TD
    A[Component] -->|dispatch action| B[FinanceContext]
    B -->|call service| C[Transaction Service]
    B -->|call service| D[Category Service]
    C -->|validate| E[Schema Validator]
    D -->|validate| E
    E -->|save| F[LocalStorage Wrapper]
    F -->|trigger backup| G[Backup Service]
    F -->|update| B
    B -->|notify| A
    B -->|show toast| H[ToastContext]
```

---

## Key Implementation Details

### 1. LocalStorage Data Service

- **Error Recovery**: Wrap all operations in try/catch, fallback to in-memory state on failure
- **Quota Handling**: Detect quota exceeded errors, compress data, clear old backups
- **Schema Validation**: Validate on read and write, auto-migrate if schema version changes
- **Automatic Backups**: Create backup before each mutation, keep last 5 backups, rotate oldest

### 2. Optimistic UI Updates

- Update UI immediately on user action
- Store pending state for rollback on failure
- Show subtle loading indicator on pending operations
- Revert with error toast if operation fails

### 3. Keyboard Navigation

- `Ctrl/Cmd + N`: New transaction
- `Ctrl/Cmd + F`: Focus filter input
- `Escape`: Close modal/dialog
- `Tab/Shift+Tab`: Navigate between interactive elements
- Arrow keys: Navigate transaction list
- `Enter`: Open/edit selected item
- `Delete`: Delete selected item (with confirmation)

### 4. Duplicate Detection (Import)

- Compare by: amount + date + category + description similarity
- Use Levenshtein distance for description matching
- Show side-by-side comparison for user review
- Allow selective merge/skip/import

### 5. CSV/JSON Import/Export

- **Export**: Generate downloadable file, include all fields
- **Import**: Parse file, validate schema, detect duplicates, preview before commit
- **Validation**: Type checking, required fields, date format, amount range
- **Feedback**: Progress indicator, success/error counts, detailed error messages

---

## Component Hierarchy

```mermaid
flowchart TD
    A[App Layout] --> B[Header]
    A --> C[Sidebar / MobileNav]
    A --> D[Main Content]
    A --> E[FAB]
    A --> F[ToastContainer]

    D --> D1[Dashboard Page]
    D --> D2[Transactions Page]
    D --> D3[Categories Page]
    D --> D4[Import/Export Page]

    D1 --> D1A[SummaryCards]
    D1 --> D1B[CategoryBreakdown]
    D1 --> D1C[TrendChart]
    D1 --> D1D[RecentTransactions]

    D2 --> D2A[TransactionFilters]
    D2 --> D2B[TransactionSort]
    D2 --> D2C[TransactionList]
    D2C --> D2C1[TransactionItem]

    E --> E1[Quick Add Transaction]
    E --> E2[Quick Add Income]
    E --> E3[Navigate to Categories]

    A --> G[Modal Portal]
    G --> G1[TransactionForm Modal]
    G --> G2[CategoryForm Modal]
    G --> G3[ConfirmDialog]
    G --> G4[DuplicateReview]
```

---

## Tailwind Configuration

- Custom color palette for categories
- Dark mode support via `class` strategy
- Responsive breakpoints: sm, md, lg, xl
- Custom component classes for cards, buttons, inputs
- Focus-visible styles for accessibility
- Reduced motion support

---

## Implementation Sequence

1. **Setup**: Initialize project, configure TypeScript, Tailwind, ESLint
2. **Types & Services**: Define all TypeScript types, implement storage layer
3. **Context & Hooks**: Build FinanceContext, ToastContext, and custom hooks
4. **Core Components**: Layout, Header, FAB, Modal, Toast
5. **Dashboard**: Summary cards, charts, recent transactions
6. **Transactions**: List, filters, sort, create/edit form
7. **Categories**: List, create/edit form, icon picker
8. **Import/Export**: CSV/JSON parsing, validation, duplicate detection
9. **Polish**: Keyboard shortcuts, optimistic updates, accessibility
10. **Documentation**: README with setup, usage, and architecture notes

---

## Setup Instructions (Preview)

```bash
# Create project
npx create-next-app@latest finance-manager --typescript --tailwind --app --eslint

# Install dependencies (only if needed beyond defaults)
npm install uuid
npm install -D @types/uuid

# Run development server
npm run dev

# Open http://localhost:3000
```

No additional dependencies required beyond Next.js defaults. All charts are built with inline SVG. All icons use inline SVG or Unicode characters.
