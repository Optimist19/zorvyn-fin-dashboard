"use client";

import { useState, useEffect } from "react";
// import { Transaction, TransactionCategory } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldError
} from "@/components/ui/field";
import { TransactionCategory } from "@/types";
import { Controller, useForm } from "react-hook-form";
import { TransactionInput, transactionSchema } from "@/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { setTransaction, toggleForm } from "@/globalStore/transactionSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";

const categories: TransactionCategory[] = [
  "Groceries",
  "Transportation",
  "Entertainment",
  "Utilities",
  "Healthcare",
  "Salary",
  "Freelance",
  "Investment",
  "Other"
];

export function TransactionForm() {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<TransactionInput>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      description: "",
      category: "Other",
      amount: "",
      type: "expense",
      status: "completed"
    }
  });

  function closeForm() {
    dispatch(toggleForm());
  }
  const addTransaction = (data: TransactionInput) => {
    console.log(data);
    setIsLoading(true);
    dispatch(setTransaction(data));
    dispatch(toggleForm());
    form.reset();
    setIsLoading(false);
  };

  return (
    <div className=" w-full max-w-md mx-auto ">
      <div className="rounded-lg border bg-white p-6 shadow-lg dark:bg-black dark:text-white">
        <p className="text-lg font-bold mb-4"> Add Transaction</p>
        <p className="text-lg font-bold mb-4">
          {" "}
          Create a new transaction entry
        </p>
        <form 
          onSubmit={form.handleSubmit(addTransaction)}
          className="space-y-4 ">
          <FieldGroup>
            <Controller
              name="date"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Date</FieldLabel>
                  <Input 
                    type="date"
                    aria-invalid={fieldState.invalid}
                    value={field.value}
                    onChange={(e) => field.onChange(e.target.value)}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup>
            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Description</FieldLabel>
                  <Input
                    aria-invalid={fieldState.invalid}
                    type="text"
                    placeholder="e.g., Grocery shopping"
                    {...field}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup>
            <Controller
              name="category"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Category</FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => field.onChange(value)}
                    aria-invalid={fieldState.invalid}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup>
            <Controller
              name="amount"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Amount</FieldLabel>
                  <Input
                    aria-invalid={fieldState.invalid}
                    type="number"
                    placeholder="e.g., 50"
                    value={field.value as number}
                    onChange={(e) => field.onChange(e.target.value)}
                    onBlur={field.onBlur}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup>
            <Controller
              name="type"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Type</FieldLabel>
                  <Select
                    value={field.value}
                    onValueChange={(value) => field.onChange(value)}
                    aria-invalid={fieldState.invalid}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="income">Income</SelectItem>
                      <SelectItem value="expense">Expense</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <FieldGroup>
            <Controller
              name="status"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field>
                  <FieldLabel>Status</FieldLabel>
                  <Select 
                    value={field.value}
                    onValueChange={(value) => field.onChange(value)}
                    aria-invalid={fieldState.invalid}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="completed">Completed</SelectItem>
                      <SelectItem value="pending">Pending</SelectItem>
                      <SelectItem value="failed">Failed</SelectItem>
                    </SelectContent>
                  </Select>
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={closeForm}
              className="cursor-pointer">
              Cancel
            </Button>
            <Button
              type="submit"
              className="cursor-pointer"
            >
              {isLoading ? "Saving..." : "Add Transaction"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
