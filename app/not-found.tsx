import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex justify-center items-center flex-col h-screen gap-2">
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Button variant="outline" className="cursor-pointer">
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  );
}
