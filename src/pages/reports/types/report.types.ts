export type InvoiceSummaryItem = {
  no: number;
  orderId: number;
  grandTotal: number;
  paymentStatus: number;
  paidAmount: number;
  customerName: string;
  customerId: number;
  lastPaidAt: string | null;
  createdAt: string;
};

export type InvoiceSummaryResponse = {
  data: InvoiceSummaryItem[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};
