"use client";

import { CSVLink } from "react-csv";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import { Download, Filter, Edit2, Trash2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import React, { useEffect, useState } from "react";
import {
  deleteFtn,
  EditFormModal,
  setTransaction,
  toggleForm
} from "@/globalStore/transactionSlice";
import { TransactionCategory } from "@/types";
import { TransactionInput } from "@/schema";
import EditTransactionForm from "./edit-tran-form";
import FilterComp from "./filter";

function TransactionsTable() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // const [transactionState, setTransactionState] = useState<TransactionInput[]>([]);
  const { role, filteredTransaction , isEditFormOpen } = useAppSelector(
    (state) => state.transaction
  );
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useAppDispatch();
  // const [transaction, setTransaction] = useState(() => {
  //   const stored = localStorage.getItem("user");
  //   return stored ? JSON.parse(stored) : [];
  // });

  useEffect(() => {
    const loadTime = setTimeout(() => {
      setIsLoading(true);
    }, 2000);

    return () => {
      clearTimeout(loadTime);
      setIsLoading(false);
    };
  }, []);

  function deleteHandle(id: string) {
    dispatch(deleteFtn({ id }));
  }

  function exportToJSON(
    trans: TransactionInput[],
    filename: string = "transactions.json"
  ): void {
    const json = JSON.stringify(trans, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  console.log(filteredTransaction);

  return (
    <Card className="animate-in fade-in-50 duration-500 delay-200">
      <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>
            Showing {filteredTransaction.length} transactions
          </CardDescription>
        </div>
        <div className="flex gap-2">
          <div className="">
            <FilterComp />
          </div>
          {role === "admin" && (
            <div className="flex gap-1">
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="h-4 w-4" />
                <CSVLink data={filteredTransaction}>CSV</CSVLink>
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => exportToJSON(filteredTransaction)}
                className="gap-2 cursor-pointer">
                <Download className="h-4 w-4 " />
                JSON
              </Button>
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {isLoading &&
          (filteredTransaction.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No transactions found
            </div>
          ) : (
            <div className="rounded-lg border overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead>Description</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Type</TableHead>
                    {role === "admin" && <TableHead>Status</TableHead>}
                    {role === "admin" && (
                      <TableHead className="text-right">Actions</TableHead>
                    )}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredTransaction.map(
                    (transact: TransactionInput & { id: string }) => (
                      <TableRow
                        key={transact.id}
                        className="transition-colors hover:bg-muted/50">
                        <TableCell className="font-medium">
                          {/* {transact.date.toLocaleDateString()} */}
                          {transact.date}
                        </TableCell>
                        <TableCell>{transact.description}</TableCell>
                        <TableCell>
                          <Badge>{transact.category}</Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium">
                          <span
                            className={
                              transact.type === "income"
                                ? "text-green-600 dark:text-green-400"
                                : "text-red-600 dark:text-red-400"
                            }>
                            {transact.type === "income" ? "+" : "-"}$
                            {transact?.amount as React.ReactNode}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Badge
                            variant={
                              transact.type === "income"
                                ? "default"
                                : "secondary"
                            }>
                            {transact.type}
                          </Badge>
                        </TableCell>
                        {role === "admin" && (
                          <TableCell>
                            <Badge
                              variant={
                                transact.status === "completed"
                                  ? "default"
                                  : transact.status === "pending"
                                    ? "secondary"
                                    : "destructive"
                              }>
                              {transact.status}
                            </Badge>
                          </TableCell>
                        )}
                        {role === "admin" && (
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-1">
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => {
                                  setSelectedId(transact.id);

                                  dispatch(EditFormModal());
                                }}
                                className="h-8 w-8 p-0 cursor-pointer"
                                title="Edit transaction">
                                <Edit2 className="h-4 w-4 " />
                              </Button>
                              {isEditFormOpen && selectedId === transact.id && (
                                <div className="fixed right-0 top-0 z-50 h-full w-full bg-black/50 backdrop-blur-sm flex items-center justify-center px-4">
                                  <EditTransactionForm id={transact.id} />
                                </div>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                onClick={() => deleteHandle(transact?.id)}
                                className="h-8 w-8 p-0 cursor-pointer"
                                title="Delete transaction">
                                <Trash2 className="h-4 w-4 cursor-pointer" />
                              </Button>
                            </div>
                          </TableCell>
                        )}
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </div>
          ))}
      </CardContent>
    </Card>
  );
}

export default TransactionsTable;
