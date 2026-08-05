// pages/AddVoucher.tsx
import { useAddVoucher } from "../hooks/useCreateVoucher";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { FieldWrapper } from "@/components/ui/FieldWrapper";

export function AddVoucher() {
  const { form, onSubmit, isPending, errors } = useAddVoucher();
  const { register, setValue } = form;

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Add Voucher</h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill in the details to create a new voucher
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Section 1 — Code + User Type */}
            <div className="grid grid-cols-2 gap-6">
              <FieldWrapper
                label="Redemption Code"
                error={errors.redemptionCode?.message}
              >
                <Input
                  {...register("redemptionCode")}
                  placeholder="e.g. SAVE2026"
                  className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                />
              </FieldWrapper>

              <FieldWrapper
                label="Deserving User Type"
                error={errors.deservingUsersType?.message}
              >
                <Select
                  defaultValue="1"
                  onValueChange={(val) =>
                    setValue("deservingUsersType", Number(val), {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger className="h-11 bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select user type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">All Users</SelectItem>
                    <SelectItem value="2">New Users</SelectItem>
                    <SelectItem value="3">Specific Users</SelectItem>
                  </SelectContent>
                </Select>
              </FieldWrapper>
            </div>

            {/* Section 2 — Date Range + Discount Type */}
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <Label className="text-sm font-medium text-gray-700">
                  Date Range
                </Label>
                <div className="flex gap-3 items-center">
                  <Input
                    type="date"
                    {...register("startDate")}
                    className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                  />
                  <span className="text-gray-300 font-light text-lg">→</span>
                  <Input
                    type="date"
                    {...register("endDate")}
                    className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <FieldWrapper
                label="Discount Type"
                error={errors.discountType?.message}
              >
                <Select
                  defaultValue="0"
                  onValueChange={(val) =>
                    setValue("discountType", Number(val), {
                      shouldValidate: true,
                    })
                  }
                >
                  <SelectTrigger className="h-11 bg-gray-50 border-gray-200">
                    <SelectValue placeholder="Select discount type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">Percentage</SelectItem>
                    <SelectItem value="1">Fixed Amount</SelectItem>
                  </SelectContent>
                </Select>
              </FieldWrapper>
            </div>

            <div className="border-t border-gray-100" />

            {/* Section 3 — Discount Value + Usage Count */}
            <div className="grid grid-cols-2 gap-6">
              <FieldWrapper
                label="Discount Value"
                error={errors.discountValue?.message}
              >
                <Input
                  type="number"
                  min={1}
                  {...register("discountValue", { valueAsNumber: true })}
                  className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                />
              </FieldWrapper>

              <FieldWrapper
                label="Allowed Usage Count"
                error={errors.allowedUsageCount?.message}
              >
                <Input
                  type="number"
                  min={0}
                  {...register("allowedUsageCount", { valueAsNumber: true })}
                  className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                />
              </FieldWrapper>
            </div>

            {/* Section 4 — Per User + Min Subtotal */}
            <div className="grid grid-cols-2 gap-6">
              <FieldWrapper label="Allowed Usage Per User">
                <Input
                  type="number"
                  min={0}
                  {...register("allowedUsagePerUser", { valueAsNumber: true })}
                  className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                />
              </FieldWrapper>

              <FieldWrapper label="Minimum Subtotal Amount">
                <Input
                  type="number"
                  min={0}
                  {...register("minimumSubtotalAmount", {
                    valueAsNumber: true,
                  })}
                  className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                />
              </FieldWrapper>
            </div>

            {/* Section 5 — Max Discount */}
            <div className="grid grid-cols-2 gap-6">
              <FieldWrapper label="Maximum Discount Amount">
                <Input
                  type="number"
                  min={0}
                  {...register("maximumDiscountAmount", {
                    valueAsNumber: true,
                  })}
                  className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                />
              </FieldWrapper>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="submit"
                disabled={isPending}
                className="px-8 h-11 bg-teal-700 hover:bg-teal-800 text-white rounded-lg font-medium transition-colors"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save Voucher"
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="px-6 h-11 text-gray-500 hover:text-gray-700"
                onClick={() => window.history.back()}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
