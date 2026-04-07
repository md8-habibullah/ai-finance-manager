# Personal Finance Manager

A production-ready personal finance manager built with Next.js, using LocalStorage as the exclusive data persistence layer.

## Features

- **Dashboard**: Overview of income, expenses, balance, category breakdown, and monthly trends
- **Transactions**: Full CRUD operations with filtering, sorting, and search
- **Categories**: Customizable income and expense categories with icons and colors
- **Import/Export**: JSON and CSV import/export with duplicate detection
- **Dark Mode**: Automatic dark mode support based on system preferences
- **Responsive**: Mobile-first design with bottom navigation for small screens
- **Accessible**: Keyboard navigation, focus-visible styles, reduced motion support

## Getting Started

### Prerequisites

- Node.js 18+ or Bun
- pnpm (recommended), npm, or yarn

### Installation

```bash
cd finance-manager
pnpm install
```

### Development

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build

```bash
pnpm build
pnpm start
```

## Project Structure

```
finance-manager/
├── src/
│   ├── app/                          # Next.js App Router pages
│   │   ├── layout.tsx                # Root layout with providers
│   │   ├── page.tsx                  # Dashboard
│   │   ├── transactions/page.tsx     # Transactions page
│   │   ├── categories/page.tsx       # Categories page
│   │   └── import-export/page.tsx    # Import/Export page
│   │
│   ├── components/
│   │   ├── dashboard/                # Dashboard widgets
│   │   ├── transactions/             # Transaction components
│   │   ├── categories/               # Category components
│   │   ├── import-export/            # Import/Export components
│   │   ├── layout/                   # Header, MobileNav, FAB
│   │   └── shared/                   # Modal, Toast, ConfirmDialog, etc.
│   │
│   ├── context/                      # React context providers
│   │   ├── FinanceContext.tsx        # Main app state
│   │   └── ToastContext.tsx          # Toast notifications
│   │
│   ├── hooks/                        # Custom React hooks
│   │   ├── useTransactions.ts        # Transaction filtering
│   │   ├── useCategories.ts          # Category access
│   │   ├── useFilters.ts             # Filter state
│   │   └── useKeyboardShortcuts.ts   # Keyboard navigation
│   │
│   ├── services/                     # Business logic
│   │   ├── storage/                  # LocalStorage layer
│   │   ├── transactions.ts           # Transaction CRUD
│   │   ├── categories.ts             # Category CRUD
│   │   ├── importExport.ts           # Import/Export logic
│   │   └── statistics.ts             # Dashboard calculations
│   │
│   ├── types/                        # TypeScript definitions
│   ├── utils/                        # Utility functions
│   └── config/                       # Configuration & defaults
```

## Data Storage

All data is stored in the browser's LocalStorage. This means:

- **No server required** - runs entirely client-side
- **Data is per-browser** - different browsers have separate data
- **Storage limit** - typically ~5-10MB per origin
- **Automatic backups** - last 5 mutations are backed up

### Export Your Data

Use the Import/Export page to download your data as JSON or CSV for backup or migration.

## Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl/Cmd + N` | New transaction |
| `Escape` | Close modal/dialog |

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4
- **Fonts**: Geist Sans + Geist Mono
- **Charts**: Custom inline SVG (no external dependencies)

## License

MIT
