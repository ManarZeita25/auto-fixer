export type OrderCustomer = {
  id: number;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  image: string | null;
  code: string;
  gender: number;
  address: string | null;
  addressAr: string | null;
  addressEn: string | null;
  accountNumber: string | null;
  commercialRecord: string | null;
  commercialRecordImage: string | null;
  vatcr: string | null;
  vatcrImage: string | null;
  organizationName: string | null;
  verified: boolean;
  isProfileCompleted: boolean;
  city: string | null;
  nationalAddress: string | null;
  areaName: string | null;
  areaId: number | null;
};

export type OrderStatus = 0 | 1 | 2 | 3 | 4 | 5;

export type Order = {
  id: number;
  type: number;
  customer: OrderCustomer;
  createdAt: string;
  confirmationDate: string;
  taxPercentage: number;
  discountPercentage: number;
  discountTotal: number;
  subTotal: number;
  grandTotal: number;
  status: OrderStatus;
  orderStep: number;
  paymentMethod: number;
  paymentStatus: number;
  paymentBatches: unknown[];
  storehouseId: number;
  storehouseName: string;
};

export type OrderListResponse = {
  data: Order[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

export type GetOrdersParams = {
  pageIndex?: number;
  pageSize?: number;
  status?: OrderStatus | null;
  orderNo?: string;
  from?: string | null;
  to?: string | null;
  countryId?: number | null;
};

export type Country = {
  id: number;
  nameEn: string;
  nameAr: string;
  isoCode: string;
  isActive: boolean;
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  0: "Not Confirmed",
  1: "Confirmed",
  2: "Completed",
  3: "Cancelled",
  4: "Pending Confirmation",
  5: "Confirmation Declined",
};

export const ORDER_STATUS_COLORS: Record<OrderStatus, string> = {
  0: "bg-gray-100 text-gray-700",
  1: "bg-blue-100 text-blue-700",
  2: "bg-green-100 text-green-700",
  3: "bg-red-100 text-red-700",
  4: "bg-yellow-100 text-yellow-700",
  5: "bg-orange-100 text-orange-700",
};
