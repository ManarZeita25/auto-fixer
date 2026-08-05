import { z } from "zod";
import type { voucherSchema } from "../schemas/voucherSchema";

export type VoucherFormValues = z.infer<typeof voucherSchema>;

export type Voucher = {
  id: number;
  discountType: number;
  discountValue: number;
  allowedUsageCount: number;
  allowedUsagePerUser: number;
  currentUsageCount: number;
  redemptionCode: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  minimumSubtotalAmount: number;
  maximumDiscountAmount: number;
  deservingUsersType: number;
};
export type VoucherResponse = {
  data: Voucher[];
  pageIndex: number;
  pageSize: number;
  totalCount: number;
  totalPages: number;
};

// export type AddVoucherPayload = {
//   redemptionCode: string;
//   discountType: number;
//   discountValue: number;
//   allowedUsageCount: number;
//   allowedUsagePerUser: number;
//   minimumSubtotalAmount: number;
//   maximumDiscountAmount: number;
//   deservingUsersType: number;
//   startDate: string;
//   endDate: string;
// };
