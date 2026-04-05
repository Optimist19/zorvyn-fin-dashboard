"use client";

import { useEffect } from "react";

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
import {
  EditFormModal,
  setTransaction,
  setUpdateTransaction,
  toggleForm
} from "@/globalStore/transactionSlice";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { set } from "zod";
import { toast } from "sonner";

const CATEGORIES: TransactionCategory[] = [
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

function EditTransactionForm({ id }: { id: string }) {
  const dispatch = useAppDispatch();
  const { isEditFormOpen, transaction } = useAppSelector(
    (state) => state.transaction
  );

  const form = useForm<TransactionInput>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      date: new Date().toISOString().split("T")[0],
      description: "",
      category: "Other",
      amount: "eg, 50",
      type: "expense",
      status: "completed"
    }
  });

  useEffect(() => {
    const transactionIdData = transaction.find((t) => t.id === id);
    if (isEditFormOpen && transactionIdData) {
      form.reset({
        date: transactionIdData.date,
        description: transactionIdData.description,
        category: transactionIdData.category,
        amount: transactionIdData.amount,
        type: transactionIdData.type,
        status: transactionIdData.status
      });
    }
  }, [isEditFormOpen, id]);

  const updateTransaction = (data: TransactionInput) => {
    console.log(data);
    dispatch(setUpdateTransaction({ ...data, id }));
    dispatch(EditFormModal());
    toast.success("Transaction updated successfully", {
      position: "top-center"
    });

    form.reset();
  };

  return (
    <div className=" w-full max-w-md mx-auto">
      <div className="rounded-lg border bg-white p-6 shadow-lg dark:bg-black dark:text-white">
        <p className="text-lg font-bold mb-4 text-left">Edit Transaction</p>
        <p className="text-lg font-bold mb-4 text-left">
          Edit the transaction details
        </p>
        <form
          onSubmit={form.handleSubmit(updateTransaction)}
          className="space-y-4">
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
                    key={field.value}
                    value={field.value}
                    onValueChange={(value) => field.onChange(value)}
                    aria-invalid={fieldState.invalid}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map((cat) => (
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
                    key={field.value}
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
                    key={field.value}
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
              onClick={() => dispatch(EditFormModal())}
              //   disabled={isLoading}
              className="cursor-pointer">
              Cancel
            </Button>
            <Button
              type="submit"
              className="cursor-pointer"

              // disabled={isLoading}
            >
              Update
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTransactionForm;
EditTransactionForm;
