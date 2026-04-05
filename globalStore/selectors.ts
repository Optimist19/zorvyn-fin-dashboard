import { TransactionInput } from "@/schema";
import { RootState } from "@/store";

// Highest spending category
export const selectHighestSpendingCategory = (state: RootState) => {
  const expenses = state.transaction.transaction.filter(
    (t) => t.type === "expense"
  );

  const categoryTotals: Record<string, number> = {};
  expenses.forEach((t) => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + (t.amount as number);
  });

  if (Object.keys(categoryTotals).length === 0) return null;

  const highest = Object.entries(categoryTotals).reduce((a, b) =>
    a[1] > b[1] ? a : b
  );

  return { category: highest[0], amount: highest[1], all: categoryTotals };
};

// Monthly comparison
export const selectMonthlyComparison = (state: RootState) => {
  const transactions = state.transaction.transaction;

  const monthlyData: Record<
    string,
    { income: number; expense: number; month: string }
  > = {};

  transactions.forEach((t) => {
    const date = new Date(t.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
    const label = date.toLocaleString("default", {
      month: "short",
      year: "numeric"
    });

    if (!monthlyData[key]) {
      monthlyData[key] = { income: 0, expense: 0, month: label };
    }

    if (t.type === "income") {
      monthlyData[key].income += t.amount as number;
    } else {
      monthlyData[key].expense += t.amount as number;
    }
  });

  return Object.entries(monthlyData)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, value]) => value);
};