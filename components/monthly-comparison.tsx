"use client";

import { useAppSelector } from "@/lib/hooks";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import { selectMonthlyComparison } from "@/globalStore/selectors";
import { RechartsDevtools } from "@recharts/devtools";

function MonthlyComparison() {
  const data = useAppSelector(selectMonthlyComparison);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium">
          Monthly Income vs Expenses
        </CardTitle>
      </CardHeader>
      <CardContent>
        {data.length === 0 ? (
          <p className="text-sm text-gray-500 text-center py-8">
            No data to display
          </p>
        ) : (
          //   <ResponsiveContainer width="100%" height={300}>
          //     <BarChart
          //       data={data}
          //       margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          //       <CartesianGrid strokeDasharray="3 3" />
          //       <XAxis
          //         dataKey="month"
          //         tick={{ fontSize: 12 }}
          //       />
          //       <YAxis
          //         tick={{ fontSize: 12 }}
          //         tickFormatter={(v) => `$${v.toLocaleString()}`}
          //       />
          //       <Tooltip
          //         formatter={(value: number) => `$${value.toLocaleString()}`}
          //       />
          //       <Legend />
          //       <Bar dataKey="income" fill="#22c55e" name="Income" radius={[4, 4, 0, 0]} />
          //       <Bar dataKey="expense" fill="#ef4444" name="Expense" radius={[4, 4, 0, 0]} />
          //     </BarChart>
          //   </ResponsiveContainer>

          <BarChart
            style={{
              width: "100%",
              maxWidth: "300px",
              maxHeight: "100px",
              aspectRatio: 1.618
            }}
            responsive
            data={data}>
            <Bar dataKey="uv" fill="#8884d8" />
            <RechartsDevtools />
          </BarChart>
        )}
      </CardContent>
    </Card>
  );
}

export default MonthlyComparison;
