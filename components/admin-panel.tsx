"use client";

import { useState } from "react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Info, Plus, Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle
} from "@/components/ui/alert-dialog";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { clearAllData, toggleForm } from "@/globalStore/transactionSlice";
import { TransactionForm } from "./transaction-form";
import TransactionsTable from "./transactions-table";
import { toast } from "sonner";

export function AdminPanel() {
  const { role, isFormOpen } = useAppSelector((state) => state.transaction);
  const [clearDialogOpen, setClearDialogOpen] = useState(false);
  const dispatch = useAppDispatch();

  if (role !== "admin") {
    return null;
  }

  function toggleFormFtn() {
    console.log(isFormOpen, "open form");
    dispatch(toggleForm());
  }

  return (
    <>
      <div className="mb-8 space-y-4">
        <Alert className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-900/20">
          <Info className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <AlertDescription className="text-blue-800 dark:text-blue-200">
            You are viewing the dashboard as an <strong>Administrator</strong>.
            You can manage transactions, export data, and access advanced
            filtering options.
          </AlertDescription>
        </Alert>

        <div className="flex flex-wrap gap-2">
          <Button
            onClick={toggleFormFtn}
            className="gap-2  cursor-pointer
">
            <Plus className="h-4 w-4" />
            Add Transaction
          </Button>
          <Button
            onClick={() => setClearDialogOpen(true)}
            variant="destructive"
            className="gap-2         cursor-pointer">
            <Trash2 className="h-4 w-4" />
            Clear All Data
          </Button>
        </div>
      </div>

      {isFormOpen && role === "admin" && (
        <div className="fixed right-0 top-0 z-50 h-full w-full bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
          <TransactionForm />
        </div>
      )}

      <AlertDialog open={clearDialogOpen} onOpenChange={setClearDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear All Transactions?</AlertDialogTitle>
            <AlertDialogDescription>
              This action will permanently delete all transactions from the
              dashboard. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="flex justify-end gap-3">
            <AlertDialogCancel className="cursor-pointer">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                dispatch(clearAllData());
                toast.success("All transactions cleared successfully", {
                  position: "top-center"
                });
              }}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90 cursor-pointer">
              Clear All
            </AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>

      <TransactionsTable />
    </>
  );
}
