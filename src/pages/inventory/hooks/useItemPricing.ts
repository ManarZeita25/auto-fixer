import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { getItemPricing, updateItemPricing } from "../services/pricingService";
import type { ItemPricing } from "../types/pricing.types";

const emptyPriceForm = {
  sellPrice: "",
  minimumPrice: "",
  discountedPrice: "",
};

export function useItemPricing(id?: string) {
  const queryClient = useQueryClient();
  const [form, setForm] = useState(emptyPriceForm);
  const [initializedId, setInitializedId] = useState<number | null>(null);

  const { data: pricing, isLoading: loading } = useQuery<ItemPricing>({
    queryKey: ["item-pricing", id],
    queryFn: () => getItemPricing(id!),
    enabled: !!id,
  });

  if (pricing && initializedId !== pricing.id) {
    setInitializedId(pricing.id);
    setForm({
      sellPrice: pricing.price?.toString() ?? "",
      minimumPrice: pricing.minimumPrice?.toString() ?? "",
      discountedPrice: pricing.discountedPrice?.toString() ?? "",
    });
  }

  const updateField = (field: keyof typeof emptyPriceForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const mutation = useMutation({
    mutationFn: () =>
      updateItemPricing(id!, {
        sellPrice: Number(form.sellPrice),
        minimumPrice: Number(form.minimumPrice),
        discountedPrice: Number(form.discountedPrice),
      }),
    onSuccess: () => {
      toast.success("Pricing updated successfully");
      queryClient.invalidateQueries({ queryKey: ["item-pricing", id] });
    },
    onError: () => {
      toast.error("Failed to update pricing");
    },
  });

  const handleSave = () => {
    if (!form.sellPrice || !form.minimumPrice || !form.discountedPrice) {
      toast.error("Please fill in all price fields");
      return;
    }
    mutation.mutate();
  };

  return {
    pricing,
    loading,
    form,
    updateField,
    handleSave,
    saving: mutation.isPending,
  };
}
