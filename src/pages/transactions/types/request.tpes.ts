export type RequestResponse = {
  data: RequestItem[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

export type RequestItem = {
  id: number;
  requesterId: number;
  requesterName: string;
  mainStoreHouseId: number;
  mainStorehouseName: string;
  secondaryStorehouseId: number;
  secondaryStorehouseName: string;
  quantity: number;
  isAssigned: boolean;
  isApproved: boolean;
  assignedName: string | null;
  assignDate: string | null;
  approvalDate: string | null;
  inventory: RequestInventory;
};

export type RequestListItem = {
  id: number;
  requesterId: number;
  requesterName: string;
  mainStorehouseName: string;
  secondaryStorehouseName: string;
  quantity: number;
  isAssigned: boolean;
  isApproved: boolean;
  assignedName: string | null;
  inventory: RequestInventory;
};

export type RequestInventory = {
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
