export type InboundInvoiceDetail = {
  id: number;
  incomingInvoiceNumber: string;
  internalInvoiceNumber: string;
  invoiceDate: string;
  inboundDate: string;
  supplier: string;
  supplierId: number;
  isApproved: boolean;
  totalQuantity: number;
  subTotal: number;
  grandTotal: number;
  inboundDetails: InboundDetail[];
};
export type InboundResponse = {
  data: InboundInvoiceDetail[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

export type InventoryItem = {
  id: number;
  code: string | null;
  image: string | null;
  barcode: string;
  serialNumber: string;
  name: string;
  modelName: string | null;
  stock: number;
  warehouseStock: number;
  reservedStock: number;
};

export type InboundDetail = {
  id: number;
  qty: number;
  remainingQty: number;
  price: number;
  expirationDate: string | null;
  inventoryItem: InventoryItem;
};

export type Supplier = {
  id: number;
  name: string;
  image: string | null;
};

export type InboundFormData = {
  supplier: string;
  incomingInvoiceNumber: string;
  internalInvoiceNumber: string;
  invoiceDate: Date;
  inboundDate: Date;
  invoiceFile: FileList;
};
