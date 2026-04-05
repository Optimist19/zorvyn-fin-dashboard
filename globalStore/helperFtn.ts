import { TransactionInput } from "@/schema";
import { UserData } from "@/types";


export const loadFromStorage = (): (TransactionInput & { id: string })[] => {
  if (typeof window === "undefined") return [];
  const stored = localStorage.getItem("user");
  return stored ? JSON.parse(stored) : [];
};


export const applyFilters = (
  transactions: (TransactionInput & { id: string })[],
  filters: UserData["activeFilters"]
) => {
  return transactions.filter((t) => {
    const matchSearch = !filters.search
      ? true
      : t.description.toLowerCase().includes(filters.search.toLowerCase());

    const matchCategory =
      filters.categories.length === 0
        ? true
        : filters.categories.includes(t.category);

    const matchType =
      filters.types.length === 0 ? true : filters.types.includes(t.type);

    const matchStatus =
      filters.statuses.length === 0
        ? true
        : filters.statuses.includes(t.status);

    const matchDate = (() => {
      if (!filters.startDate || !filters.endDate) return true;
      const date = new Date(t.date);
      const start = new Date(`${filters.startDate}T00:00:00`);
      const end = new Date(`${filters.endDate}T23:59:59.999`);
      return date >= start && date <= end;
    })();

    return (
      matchSearch && matchCategory && matchType && matchStatus && matchDate
    );
  });
};