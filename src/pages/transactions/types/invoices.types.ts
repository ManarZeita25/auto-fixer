export const OrderType = {
  Regular: 0,
} as const;

export type OrderType = (typeof OrderType)[keyof typeof OrderType];

export const OrderStatus = {
  Pending: 1,
  Confirmed: 2,
  Processing: 3,
  Cancelled: 4,
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export const PaymentMethod = {
  Cash: 0,
  Card: 1,
  BankTransfer: 2,
  Online: 3,
  Other: 4,
} as const;

export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];

export const PaymentStatus = {
  Unpaid: 0,
  Paid: 1,
  PartiallyPaid: 2,
  Refunded: 3,
} as const;

export type PaymentStatus = (typeof PaymentStatus)[keyof typeof PaymentStatus];

export const Gender = {
  Male: 0,
  Female: 1,
  Other: 2,
  Unknown: 3,
} as const;

export type Gender = (typeof Gender)[keyof typeof Gender];

// ── Customer ──────────────────────────────────────────────────────────────────

export type OrderCustomer = {
  id: number;
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  image: string | null;
  code: string;
  gender: Gender;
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

export type PaymentBatch = {
  id: number;
  amount: number;
  date: string;
  method: PaymentMethod;
};

export type Order = {
  id: number;
  type: OrderType;
  customer: OrderCustomer;
  createdAt: string;
  confirmationDate: string | null;
  taxPercentage: number;
  discountPercentage: number;
  discountTotal: number;
  subTotal: number;
  grandTotal: number;
  status: OrderStatus;
  orderStep: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paymentBatches: PaymentBatch[];
  storehouseId: number;
  storehouseName: string;
};

export type OrdersRequest = {
  pageNumber: number;
  pageSize: number;
  searchKey?: string;
  status?: OrderStatus;
};

export type OrdersResponse = {
  data: Order[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

// ── Display helpers ───────────────────────────────────────────────────────────

export const ORDER_STATUS_LABEL: Record<OrderStatus, string> = {
  [OrderStatus.Pending]: "Pending",
  [OrderStatus.Confirmed]: "Confirmed",
  [OrderStatus.Processing]: "Processing",
  [OrderStatus.Cancelled]: "Cancelled",
};

export const ORDER_STATUS_COLOR: Record<OrderStatus, string> = {
  [OrderStatus.Pending]: "bg-yellow-100 text-yellow-800",
  [OrderStatus.Confirmed]: "bg-blue-100 text-blue-800",
  [OrderStatus.Processing]: "bg-purple-100 text-purple-800",
  [OrderStatus.Cancelled]: "bg-red-100 text-red-800",
};

export const PAYMENT_STATUS_LABEL: Record<PaymentStatus, string> = {
  [PaymentStatus.Unpaid]: "Unpaid",
  [PaymentStatus.Paid]: "Paid",
  [PaymentStatus.PartiallyPaid]: "Partially Paid",
  [PaymentStatus.Refunded]: "Refunded",
};

export const PAYMENT_METHOD_LABEL: Record<PaymentMethod, string> = {
  [PaymentMethod.Cash]: "Cash",
  [PaymentMethod.Card]: "Card",
  [PaymentMethod.BankTransfer]: "Bank Transfer",
  [PaymentMethod.Online]: "Online",
  [PaymentMethod.Other]: "Other",
};
