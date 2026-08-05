export type Warehouse = {
  id: string;
  name: string;
  address: string;
  availableQuantities: number;
  numberOfSections: number;
  totalShelves: number;
};
export type WarehouseListResponse = {
  data: Warehouse[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};
export type GetWarehousesParams = {
  searchKey?: string;
  pageNumber: number;
  pageSize: number;
  hasItems: boolean;
};
