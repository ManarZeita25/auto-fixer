export type InventoryItem = {
  id: number;
  discountedPrice: number;
  discountPercentage: number;
  price: number;
  lastBuyPrice: number;
  code: string;
  image: string | null;
  barcode: string;
  serialNumber: string;
  name: string;
  modelName: string;
  currencyEn: string;
  currencyAr: string;
  currency: string | null;
  categoryNameEn: string;
  categoryNameAr: string;
  categoryName: string | null;
  quantityEn: string;
  quantityAr: string;
  quantity: string | null;
  variantEn: string;
  variantAr: string;
  variant: string | null;
  specific: string;
  categoryId: number;
  manufactureCompanyId: number;
  supplierId: number;
  supplierName: string | null;
  measurementCodeId: number;
  stock: number;
  alertQty: number;
  warehouseStock: number;
  reservedStock: number;
  numberOfOrders: number;
  description: string;
  manufacturerCompany: unknown | null;
  category: unknown | null;
};
export type InventoryResponse = {
  data: InventoryItem[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};
export type ManufacturerCompany = {
  id: number;
  nameEn: string;
  nameAr: string;
  code: string;
};

export type Supplier = {
  id: number;
  name: string;
  code: string;
};

export type Category = {
  id: number;
  nameEn: string;
  nameAr: string;
  name: string | null;
  code: string;
};

export type MeasurementCode = {
  id: number;
  nameEn: string;
  nameAr: string;
  code: string;
};

export type InventoryItemDetail = {
  id: number;
  code: string;
  image: string | null;
  barcode: string;
  serialNumber: string;
  name: string;
  modelName: string | null;
  specific: string | null;
  description: string | null;
  isActive: boolean;
  manufacturerCompany: ManufacturerCompany | null;
  supplier: Supplier | null;
  category: Category | null;
  measurementCode: MeasurementCode | null;
  inventoryItemImages: { id: number; url: string }[];
};
