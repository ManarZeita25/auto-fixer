import { format } from "date-fns";
import { CalendarIcon, FileSearch, Download, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useCompanyReport } from "../hooks/useCompanyReport";
import type { InvoiceSummaryItem } from "../types/report.types";

const PaymentBadge = ({ status }: { status: number }) =>
  status === 1 ? (
    <Badge className="bg-green-100 text-green-700 hover:bg-green-100">
      Paid
    </Badge>
  ) : (
    <Badge className="bg-red-100 text-red-700 hover:bg-red-100">Unpaid</Badge>
  );

export function CompanyReport() {
  const {
    date,
    setDate,
    pageSize,
    setPageSize,
    pageNumber,
    downloading,
    loading,
    data,
    totalCount,
    totalPages,
    handleSearch,
    handleDownload,
    handlePageChange,
  } = useCompanyReport();

  return (
    <div className="p-6 space-y-4">
      {/* Header Card */}
      <div className="rounded-lg border bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b px-6 py-4">
          <FileSearch className="h-5 w-5" />
          <h1 className="text-xl font-semibold">Company Invoices Summary</h1>
          {totalCount > 0 && (
            <span className="ml-auto text-sm text-muted-foreground">
              {totalCount} records
            </span>
          )}
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Date Range */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Date Range</label>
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
              <Input
                type="number"
                value={pageSize}
                onChange={(e) => setPageSize(Number(e.target.value))}
              />
            </div>

            {/* Page Number */}
            <div className="space-y-2">
              <label className="text-sm font-medium">Page Number</label>
              <Input type="number" value={pageNumber} readOnly />
            </div>
          </div>

          {/* Actions */}
          <div className="mt-6 flex gap-3">
            <Button onClick={handleSearch} disabled={loading}>
              <Search className="mr-2 h-4 w-4" />
              {loading ? "Loading..." : "Search"}
            </Button>
            <Button
              variant="outline"
              onClick={handleDownload}
              disabled={downloading || data.length === 0}
            >
              <Download className="mr-2 h-4 w-4" />
              {downloading ? "Downloading..." : "Download Excel"}
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      {data.length > 0 && (
        <div className="rounded-lg border bg-white shadow-sm">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>#</TableHead>
                <TableHead>Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Grand Total</TableHead>
                <TableHead>Paid Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Paid</TableHead>
                <TableHead>Created</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((row: InvoiceSummaryItem, index) => (
                <TableRow key={row.orderId}>
                  <TableCell className="text-muted-foreground">
                    {(pageNumber - 1) * pageSize + index + 1}
                  </TableCell>
                  <TableCell className="font-medium">#{row.orderId}</TableCell>
                  <TableCell>{row.customerName}</TableCell>
                  <TableCell>{row.grandTotal.toFixed(2)}</TableCell>
                  <TableCell>{row.paidAmount.toFixed(2)}</TableCell>
                  <TableCell>
                    <PaymentBadge status={row.paymentStatus} />
                  </TableCell>
                  <TableCell>
                    {row.lastPaidAt
                      ? format(new Date(row.lastPaidAt), "yyyy-MM-dd")
                      : "—"}
                  </TableCell>
                  <TableCell>
                    {format(new Date(row.createdAt), "yyyy-MM-dd")}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between border-t px-6 py-4">
              <span className="text-sm text-muted-foreground">
                Page {pageNumber} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(pageNumber - 1)}
                  disabled={pageNumber === 1 || loading}
                >
                  Previous
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handlePageChange(pageNumber + 1)}
                  disabled={pageNumber === totalPages || loading}
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Empty state */}
      {!loading && data.length === 0 && (
        <div className="rounded-lg border bg-white shadow-sm py-16 text-center text-muted-foreground">
          Select a date range and click Search to load the report.
        </div>
      )}
    </div>
  );
}
