import * as React from "react";
import { addDays, format } from "date-fns";
import { CalendarIcon, FileSearch, Download } from "lucide-react";
import { type DateRange } from "react-day-picker";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import { useCustomers } from "../hooks/useCustomers";

export function CustomerBalance() {
  const [date, setDate] = React.useState<DateRange | undefined>({
    from: new Date(2026, 4, 16),
    to: addDays(new Date(2026, 4, 16), 30),
  });
  const { data: customers = [], isLoading, error } = useCustomers();
  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>Failed to load customers</div>;
  }
  return (
    <div className="p-6">
      <div className="rounded-lg border bg-white shadow-sm">
        {/* Header */}
        <div className="flex items-center gap-2 border-b px-6 py-4">
          <FileSearch className="h-5 w-5" />
          <h1 className="text-xl font-semibold">Customer Balance Report</h1>
        </div>

        {/* Form */}
        <div className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Customer */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                <span className="text-red-500">*</span> Customer
              </label>

              <Select>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select customer" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    {customers.map((customer) => (
                      <SelectItem
                        key={customer.id}
                        value={customer.id.toString()}
                      >
                        {customer.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Date Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium">
                <span className="text-red-500">*</span> Date Range
              </label>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between font-normal"
                  >
                    {date?.from && date?.to ? (
                      <>
                        {format(date.from, "yyyy-MM-dd")}
                        <span className="mx-2">→</span>
                        {format(date.to, "yyyy-MM-dd")}
                      </>
                    ) : (
                      "Select Date Range"
                    )}

                    <CalendarIcon className="h-4 w-4 opacity-60" />
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="range"
                    selected={date}
                    onSelect={setDate}
                    numberOfMonths={2}
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Page Size */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Page Size</label>

              <Input type="number" defaultValue={50} />
            </div>

            {/* Page Number */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Page Number</label>

              <Input type="number" defaultValue={1} />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-8 flex gap-3">
            <Button>
              <FileSearch className="mr-2 h-4 w-4" />
              Preview
            </Button>

            <Button variant="outline">
              <Download className="mr-2 h-4 w-4" />
              Download Excel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
