import { useState } from "react";
import { addDays, format } from "date-fns";
import { type DateRange } from "react-day-picker";
import { toast } from "sonner";
import {
  getCompanyInvoicesSummary,
  downloadCompanyInvoicesSummary}
  from "../services/reportService"
  import type {InvoiceSummaryItem
} from "../types/report.types";

export function useCompanyReport() {
  const [date, setDate] = useState<DateRange | undefined>({
    from: new Date(2026, 4, 16),
    to: addDays(new Date(2026, 4, 16), 30),
  });
  const [pageSize, setPageSize] = useState(50);
  const [pageNumber, setPageNumber] = useState(1);
  const [downloading, setDownloading] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<InvoiceSummaryItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const buildParams = () => ({
    startDate: format(date!.from!, "yyyy-MM-dd"),
    endDate: format(date!.to!, "yyyy-MM-dd"),
    pageSize,
    pageNumber,
  });

  const handleSearch = async () => {
    if (!date?.from || !date?.to) {
      toast.error("Please select a date range");
      return;
    }
    setLoading(true);
    try {
      const result = await getCompanyInvoicesSummary(buildParams());
      setData(result.data);
      setTotalCount(result.totalCount);
      setTotalPages(result.totalPages);
    } catch {
      toast.error("Failed to load report");
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = async () => {
    if (!date?.from || !date?.to) {
      toast.error("Please select a date range");
      return;
    }
    setDownloading(true);
    try {
      const blob = await downloadCompanyInvoicesSummary(buildParams());
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `company-invoices-${format(date.from, "yyyy-MM-dd")}-${format(date.to, "yyyy-MM-dd")}.xlsx`
      );
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      toast.success("Report downloaded successfully");
    } catch {
      toast.error("Failed to download report");
    } finally {
      setDownloading(false);
    }
  };

  const handlePageChange = (newPage: number) => {
    setPageNumber(newPage);
  };

  return {
    date, setDate,
    pageSize, setPageSize,
    pageNumber,
    downloading, loading,
    data, totalCount, totalPages,
    handleSearch, handleDownload, handlePageChange,
  };
}