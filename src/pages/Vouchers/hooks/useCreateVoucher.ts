// hooks/useCreateVoucher.ts
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { addVoucher } from "../services/VoucherService";
import { voucherSchema } from "../schemas/voucherSchema";
import type { VoucherFormValues } from "../types/voucher";

export const useAddVoucher = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const today = new Date().toISOString().split("T")[0];

  const form = useForm<VoucherFormValues>({
    resolver: zodResolver(voucherSchema),
    defaultValues: {
      redemptionCode: "",
      discountType: 0,
      discountValue: 1,
      allowedUsageCount: 0,
      allowedUsagePerUser: 0,
      minimumSubtotalAmount: 0,
      maximumDiscountAmount: 0,
      deservingUsersType: 1,
      startDate: today,
      endDate: today,
    },
  });

  const mutation = useMutation({
    mutationFn: addVoucher,
    onSuccess: () => {
      toast.success("Voucher added successfully");
      queryClient.invalidateQueries({ queryKey: ["vouchers"] });
      navigate("/vouchers");
    },
    onError: () => {
      toast.error("Failed to add voucher");
    },
  });

  const onSubmit = form.handleSubmit((values: VoucherFormValues) => {
    mutation.mutate(values);
  });

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
    errors: form.formState.errors,
  };
};
