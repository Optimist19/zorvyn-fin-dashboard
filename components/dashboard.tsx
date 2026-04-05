"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

import { TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useAppSelector } from "@/lib/hooks";
import { TransactionInput } from "@/schema";
import PieChartIncome from "./category-chart/pie-chart-income";
import PieChartExpenses from "./category-chart/pie-chart-expenses";
import ViewerComp from "./viewer-comp";
import { AdminPanel } from "./admin-panel";
import Loading from "@/app/loading";
import { useEffect, useState } from "react";
import HighestSpending from "./highest-spending";
import MonthlyComparison from "./monthly-comparison";

export function Dashboard() {
  const { transaction, role } = useAppSelector((state) => state.transaction);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  const totalIncome = (transaction as TransactionInput[])
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + (t.amount as number), 0);

  const totalExpenses = (transaction as TransactionInput[])
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + (t.amount as number), 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Balance</CardTitle>
            <Wallet className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${balance}</div>
            <p className="text-xs text-muted-foreground">
              {balance >= 0 ? "Positive balance" : "Negative balance"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Income</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">
              ${totalIncome}
            </div>
            <p className="text-xs text-muted-foreground">
              {
                (transaction as TransactionInput[]).filter(
                  (t) => t.type === "income"
                ).length
              }{" "}
              transactions
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total Expenses
            </CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600 dark:text-red-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600 dark:text-red-400">
              ${totalExpenses}
            </div>
            <p className="text-xs text-muted-foreground">
              {
                (transaction as TransactionInput[]).filter(
                  (t) => t.type === "expense"
                ).length
              }{" "}
              transactions
            </p>
          </CardContent>
        </Card>
      </div>

      <main>
        {role === "admin" ? <AdminPanel /> : <ViewerComp />}
        <section className="py-8">
          <Card>
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
              <CardDescription>Your latest financial activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {(transaction as TransactionInput[])
                  .slice(0, 5)
                  .map((trans, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded-lg border border-border p-3">
                      <div>
                        <p className="font-medium text-foreground">
                          {trans.description}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {trans.category} •{" "}
                          {new Date(trans.date).toLocaleDateString("en-GB")}
                        </p>
                      </div>
                      <span
                        className={`font-bold ${
                          trans.type === "income"
                            ? "text-green-600 dark:text-green-400"
                            : "text-red-600 dark:text-red-400"
                        }`}>
                        {trans.type === "income" ? "+" : "-"}$
                        {trans.amount as number}
                      </span>
                    </div>
                  ))}
                {(transaction as TransactionInput[]).length === 0 && (
                  <div className="py-12 text-center">
                    <p className="text-muted-foreground">No transactions yet</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-8 lg:grid-cols-2">
          {transaction.length > 0 && (
            <>
              <PieChartExpenses />
              <PieChartIncome />
            </>
          )}
        </section>

        <section>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
            <HighestSpending />
            <MonthlyComparison />
          </div>
        </section>
      </main>
    </div>
  );
}
