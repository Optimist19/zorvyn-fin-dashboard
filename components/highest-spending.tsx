"use client";

import { useAppSelector } from "@/lib/hooks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingDown } from "lucide-react";
import { selectHighestSpendingCategory } from "@/globalStore/selectors";

function HighestSpending() {
  const data = useAppSelector(selectHighestSpendingCategory);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium">
          Highest Spending Category
        </CardTitle>
        <TrendingDown className="h-4 w-4 text-red-500" />
      </CardHeader>
      <CardContent>
        {!data ? (
          <p className="text-sm text-gray-500">No expense data yet</p>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-3">
              <Badge variant="destructive" className="text-sm px-3 py-1">
                {data.category}
              </Badge>
              <span className="text-2xl font-bold text-red-600 dark:text-red-400">
                ${(data.amount as number).toLocaleString()}
              </span>
            </div>
            <div className="space-y-1">
              {Object.entries(data.all)
                .sort(([, a], [, b]) => b - a)
                .slice(0, 4)
                .map(([category, amount]) => (
                  <div
                    key={category}
                    className="flex justify-between text-sm text-gray-500">
                    <span>{category}</span>
                    <span>${(amount as number).toLocaleString()}</span>
                  </div>
                ))}
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default HighestSpending;