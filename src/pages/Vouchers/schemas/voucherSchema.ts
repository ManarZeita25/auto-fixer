import { z } from "zod";

export const voucherSchema = z.object({
  redemptionCode: z.string().min(1, "Redemption Code is required"),
  discountValue: z.number().min(1, "Discount Value must be at least 1"),
  allowedUsageCount: z
    .number()
    .min(1, "Allowed Usage Count must be at least 1"),
  deservingUsersType: z.number().min(0, "Deserving Users Type is required"),
  discountType: z.number().min(0, "Discount Type is required"),
  allowedUsagePerUser: z.number(),
  minimumSubtotalAmount: z.number(),
  maximumDiscountAmount: z.number(),
  startDate: z.string(),
  endDate: z.string(),
});
