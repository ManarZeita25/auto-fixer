export type ItemPricing = {
  id: number;
  code: string;
  image: string | null;
  barcode: string;
  serialNumber: string;
  name: string;
  modelName: string;
  specific: string;
  description: string;
  stock: number;
  discountedPrice: number;
  discountPercentage: number;
  price: number;
  lastBuyPrice: number;
  minimumPrice: number;
  quantityEn: string;
  categoryNameEn: string;
  supplierName: string | null;
  lastInboundDetails: LastInboundDetails | null;
  pricingHistory: PricingHistoryEntry[];
};
export type PricingHistoryEntry = {
  id: number;
  date: string;
  minimumPrice: number;
  sellPrice: number;
  discountedPrice: number;
  changedBy: string;
};
export type LastInboundDetails = {
  internalInvoiceNumber: string | null;
  incomingInvoiceNumber: string | null;
  invoiceDate: string | null;
  inboundDate: string | null;
  buyPrice: number | null;
  totalPrice: number | null;
  supplierName: string | null;
};
