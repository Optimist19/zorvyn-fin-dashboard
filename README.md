# Zorvyn Finance Dashboard App

A modern personal finance dashboard built with Next.js 16, React 19, Redux Toolkit, Zod, and Recharts.

The app helps users track income and expenses, filter and explore transactions, and understand spending patterns through charts and summary cards.

## Overview

This project uses a client-first approach:

- Transactions are created and managed in the UI.
- State is handled with Redux Toolkit.
- Data persists in browser localStorage.
- Forms are validated with Zod + React Hook Form.
- Visualizations are rendered with Recharts.

There is no backend API in the current version.

## Features

- Role-based dashboard mode:
  - Viewer: read-only access to metrics and transaction table.
  - Admin: add, edit, delete, clear, and export transactions.
- Summary cards:
  - Total balance, total income, total expenses.
- Transaction management:
  - Create transaction form with schema validation.
  - Edit and delete existing transactions.
  - Bulk clear with confirmation dialog.
- Filtering and search:
  - Date range filter.
  - Text search by description.
  - Category, type, and status filters.
- Analytics:
  - Income and expense breakdown pie charts by category.
  - Highest spending category widget.
  - Monthly income vs expense comparison.
- Export options (Admin):
  - CSV export.
  - JSON export.
- UX:
  - Light/dark theme toggle.
  - Toast notifications for actions.

## Tech Stack

- Framework: Next.js 16 (App Router)
- Language: TypeScript
- UI: Tailwind CSS + shadcn/ui + Radix primitives
- State: Redux Toolkit + React Redux
- Forms and Validation: React Hook Form + Zod
- Charts: Recharts
- Notifications: Sonner

## Setup Instructions

### 1) Prerequisites

- Node.js 20+ recommended
- npm 10+ (or compatible package manager)

### 2) Install dependencies

```bash
npm install
```

### 3) Start development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 4) Production build

```bash
npm run build
npm run start
```

### 5) Lint

```bash
npm run lint
```

## How It Works (Approach)

### App structure

- `app/layout.tsx` wires global providers (theme, Redux store, toaster).
- `app/page.tsx` renders the top navigation and dashboard shell.

### State and persistence

- Redux slice in `globalStore/transactionSlice.ts` manages:
  - role (`viewer` or `admin`)
  - modal state (create/edit form visibility)
  - `transaction` and `filteredTransaction`
  - `activeFilters`
- On startup, transactions are loaded from localStorage key `user`.
- Create/edit/delete/clear actions update Redux state and localStorage.

### Validation and form flow

- `schema.ts` defines transaction constraints using Zod.
- `components/transaction-form.tsx` uses `react-hook-form` + `zodResolver` to ensure valid inputs before state updates.

### Filtering pipeline

- Filter controls are in `components/filter.tsx`.
- Filtering logic is centralized in `globalStore/helperFtn.ts` (`applyFilters`).
- Multiple filters can be combined (search + category + type + status + date).

### Derived analytics

- `globalStore/selectors.ts` computes insights from transaction state:
  - highest spending category
  - monthly income/expense aggregation
- Chart components consume these derived values to avoid duplicated logic.

## User Flows

### Admin flow

1. Switch role to `Admin` from the top-right role menu.
2. Click `Add Transaction` and submit the form.
3. Use `Filter` to refine results.
4. Edit/delete rows, or clear all data.
5. Export current filtered data to CSV or JSON.

### Viewer flow

1. Keep role as `Viewer`.
2. Review KPIs, charts, and recent transactions.
3. Use filters for analysis without data mutation actions.

## Data Model

Each transaction includes:

- `date`
- `description`
- `category` (e.g., Groceries, Salary, Investment)
- `amount`
- `type` (`income` or `expense`)
- `status` (`completed`, `pending`, `failed`)
- `id` (generated client-side)

## Notes

- Data is local to the browser where it is created.
- Clearing browser storage (or using another browser/device) will not share data.
- No environment variables are required for the current version.
