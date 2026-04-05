export type UserRole = "admin" | "viewer";

export type TransactionCategory =
  | "Groceries"
  | "Transportation"
  | "Entertainment"
  | "Utilities"
  | "Healthcare"
  | "Salary"
  | "Freelance"
  | "Investment"
  | "Other";

//   export interface Transaction {
//     date: string;
//   description: string;
//   category: TransactionCategory;
//   amount: number;
//   type: 'income' | 'expense';
//   status: 'completed' | 'pending' | 'failed';
// }

// export interface FilterState {
//   dateRange: { start: Date; end: Date };
//   categories: TransactionCategory[];
//   types: ('income' | 'expense')[];
//   statuses: ('completed' | 'pending' | 'failed')[];
//   searchTerm: string;
// }

// export type endDateType = string | undefined;
// export type startDateType = string | undefined;
