import { useAppSelector } from "@/lib/hooks";
import { CardDescription } from "./ui/card";

function CardDescriptionComp() {
  const { transaction } = useAppSelector((state) => state.transaction);
  return (
    <CardDescription>Showing {transaction.length} transactions</CardDescription>
  );
}

export default CardDescriptionComp;
