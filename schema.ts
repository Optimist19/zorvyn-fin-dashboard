import * as z from "zod";

export const transactionSchema = z.object({
  date: z.string().min(1, "Date is required"),
  description: z.string().trim().min(1, "Description is required"),
  category: z.enum([
    "Groceries",
    "Transportation",
    "Entertainment",
    "Utilities",
    "Healthcare",
    "Salary",
    "Freelance",
    "Investment",
    "Other"
  ]),
  amount: z.coerce.number().positive("Amount must be greater than 0"),
  type: z.enum(["income", "expense"]),
  status: z.enum(["completed", "pending", "failed"])
});

export type TransactionInput = z.input<typeof transactionSchema>;
export type Transaction = z.output<typeof transactionSchema>;
