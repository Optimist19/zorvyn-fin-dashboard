"use client";

import { TransactionCategory } from "@/types";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetDescription,
  SheetHeader,
  SheetTitle
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar, Filter } from "lucide-react";
import { useState } from "react";
import {
  filterByCategoryFtn,
  filterByDateFtn,
  filterByTypeFtn,
  resetFiltersFtn,
  SearchFtn,
  statusFtn
} from "@/globalStore/transactionSlice";
import { useAppDispatch } from "@/lib/hooks";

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

const transactionType = ["income", "expense"] as const;
const statuses = ["completed", "pending", "failed"] as const;

function FilterComp() {
  const dispatch = useAppDispatch();
  const [filterByDate, setFilterByDate] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: "",
    endDate: ""
  });

  const [filterBySearch, setFilterBySearch] = useState<string>("");

  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>([]);

const categoryHandle = (category: string) => {
  const next = selectedCategories.includes(category)
    ? selectedCategories.filter((c) => c !== category)
    : [...selectedCategories, category];

  setSelectedCategories(next);
  dispatch(filterByCategoryFtn({ category: next })); // ✅ uses updated value
};

const typeHandle = (type: string) => {
  const next = selectedTypes.includes(type)
    ? selectedTypes.filter((c) => c !== type)
    : [...selectedTypes, type];

  setSelectedTypes(next);
  dispatch(filterByTypeFtn({ type: next })); 
};

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextDateFilter = {
      ...filterByDate,
      [e.target.name]: e.target.value
    };
    setFilterByDate(nextDateFilter);

    const { startDate, endDate } = nextDateFilter;
    if (!startDate || !endDate) return;
    dispatch(filterByDateFtn({ startDate, endDate }));
  };

  const filterBySearchFtn = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilterBySearch(e.target.value);

    dispatch(SearchFtn({ search: e.target.value }));
  };

const filterByStatusFtn = (status: string) => {
  const next = selectedStatuses.includes(status)
    ? selectedStatuses.filter((c) => c !== status)
    : [...selectedStatuses, status];

  setSelectedStatuses(next);
  dispatch(statusFtn({ status: next })); 
};

  const resetFilters = () => {
    setFilterByDate({ startDate: "", endDate: "" });
    setFilterBySearch("");
    setSelectedCategories([]);
    setSelectedTypes([]);
    setSelectedStatuses([]);
    dispatch(resetFiltersFtn());
  };

  console.log(selectedCategories, "fffff");

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2 cursor-pointer">
          <Filter className="h-4 w-4" />
          Filter
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:w-96 overflow-y-auto px-2">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Filter className="h-4 w-4" />
            FILTER
          </SheetTitle>
          <SheetDescription>Refine your transactions view</SheetDescription>
        </SheetHeader>

        <div className="space-y-6 py-4">
          {/* Date Range */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Date Range</Label>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <Input
                  type="date"
                  name="startDate"
                  value={filterByDate.startDate}
                  onChange={(e) => handleDateChange(e)}
                  
                  className="text-sm"
                />
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <Input
                  type="date"
                  name="endDate"
                  value={filterByDate.endDate}
                  onChange={(e) => handleDateChange(e)}
                  
                  className="text-sm"
                />
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="space-y-3">
            <Label htmlFor="search" className="text-base font-semibold">
              Search
            </Label>
            <Input
              id="search"
              placeholder="Searching for..."
              value={filterBySearch}
              onChange={filterBySearchFtn}
              className="text-sm"
            />
          </div>

          {/* Categories */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Categories</Label>
            <div className="space-y-2">
              {categories.map((category) => (
                <div
                  key={category}
                  className="flex items-center space-x-2 cursor-pointer"
                  // onClick={() => categoryHandle(category)}
                  >
                  <Checkbox
                    id={`cat-${category}`}
                    checked={selectedCategories.includes(category)} 
                    onCheckedChange={() => categoryHandle(category)}
                  />
                  <Label
                    htmlFor={`cat-${category}`}
                    className="font-normal cursor-pointer">
                    {category}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Transaction Types */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Transaction Types</Label>
            <div className="space-y-2">
              {transactionType.map((type: string) => (
                <div
                  key={type}
                  className="flex items-center space-x-2 cursor-pointer"
                  // onClick={() => typeHandle(type)}
                  >
                  <Checkbox
                    id={`type-${type}`}
                    checked={selectedTypes.includes(type)} 
                    onCheckedChange={() => typeHandle(type)}
                  />
                  <Label
                    htmlFor={`type-${type}`}
                    className="font-normal cursor-pointer">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Status */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">
              Transaction Status
            </Label>
            <div className="space-y-2">
              {statuses.map((status: string) => (
                <div
                  key={status}
                  className="flex items-center space-x-2 cursor-pointer"
                  // onClick={() => filterByStatusFtn(status)}
                  >
                  <Checkbox
                    id={`status-${status}`}
                    checked={selectedStatuses.includes(status)} 
                    onCheckedChange={() => filterByStatusFtn(status)}
                  />
                  <Label
                    htmlFor={`status-${status}`}
                    className="font-normal cursor-pointer">
                    {status}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-center pt-4">
            <Button variant="outline" className="cursor-pointer w-[100%] font-extrabold" onClick={resetFilters}>
              Reset
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default FilterComp;
