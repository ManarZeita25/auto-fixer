import { api } from "@/api/api";
import type { PaginationParams } from "@/types/common";
import type { VoucherFormValues, VoucherResponse } from "../types/voucher";
import { endPoints } from "@/api/endpoints";

import { apiRequest } from "@/api/apiRequest";

export const getVouchers = async ({
  pageNumber = 1,
  pageSize = 10,
}: PaginationParams): Promise<VoucherResponse> =>
  apiRequest(
    () =>
      api.get(endPoints.voucher.getVoucherList, {
        params: { page: pageNumber, pageSize },
      }),
    "Failed to fetch vouchers",
  );

export const addVoucher = async (values: VoucherFormValues): Promise<void> => {
  const payload = {
    redemptionCode: values.redemptionCode,
    discountType: values.discountType,
    discountValue: values.discountValue,
    allowedUsageCount: values.allowedUsageCount,
    allowedUsagePerUser: values.allowedUsagePerUser,
    minimumSubtotalAmount: values.minimumSubtotalAmount,
    maximumDiscountAmount: values.maximumDiscountAmount,
    deservingUsersType: values.deservingUsersType,
    startDate: values.startDate,
    endDate: values.endDate,
  };

  return apiRequest(
    () => api.post(endPoints.voucher.createVoucher, payload),
    "Failed to add voucher",
  );
};
