import {
  Pie,
  PieChart,
  PieLabelRenderProps,
  PieSectorShapeProps,
  Sector
} from "recharts";
import { RechartsDevtools } from "@recharts/devtools";
import { useAppSelector } from "@/lib/hooks";

// #region Sample data
// const data = [
//   { name: "Group A", value: 400 },
//   { name: "Group B", value: 300 },
//   { name: "Group C", value: 300 },
//   { name: "Group D", value: 200 }
// ];

// #endregion
const RADIAN = Math.PI / 180;
const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#381c0e",
  "#0e1d38",
  "#1c380e",
  "#cb4c81",
  "#cfd7e1"
];

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent
}: PieLabelRenderProps) => {
  if (cx == null || cy == null || innerRadius == null || outerRadius == null) {
    return null;
  }
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const ncx = Number(cx);
  const x = ncx + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
  const ncy = Number(cy);
  const y = ncy + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > ncx ? "start" : "end"}
      dominantBaseline="central">
      {`${((percent ?? 1) * 100).toFixed(0)}%`}
    </text>
  );
};

const MyCustomPie = (props: PieSectorShapeProps) => {
  return <Sector {...props} fill={COLORS[props.index % COLORS.length]} />;
};

function PieChartIncome({
  isAnimationActive = true
}: {
  isAnimationActive?: boolean;
}) {
  const { transaction } = useAppSelector((state) => state.transaction);

  const categoryData: Record<string, number> = {};
  transaction
    .filter((t) => t.type === "income")
    .forEach((t) => {
      categoryData[t.category] =
        (categoryData[t.category] || 0) + (t.amount as number);
    });

  const data = Object.entries(categoryData).map(([category, amount]) => ({
    category,
    amount
  }));

  return (
    <div>
      <p className="text-green-600 dark:text-green-400 font-bold">
        Income of each category
      </p>
      <PieChart
        style={{
          width: "100%",
          maxWidth: "500px",
          maxHeight: "80vh",
          aspectRatio: 1
        }}
        responsive>
        <Pie
          data={data}
          labelLine={false}
          label={renderCustomizedLabel}
          fill="#8884d8"
          dataKey="amount"
          nameKey="category"
          isAnimationActive={isAnimationActive}
          shape={MyCustomPie}
        />
        <RechartsDevtools />
      </PieChart>
    </div>
  );
}

export default PieChartIncome;
