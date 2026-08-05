import { useQuery, useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { getInboundById } from "../services/inboundService";
import { api } from "../../../api/api";
import type { InboundInvoiceDetail } from "../types/inbounds";

export function useDistributeInbound(id?: number) {
  const { data: invoice, isLoading: loading } = useQuery<InboundInvoiceDetail>({
    queryKey: ["inbound-invoice", id],
    queryFn: () => getInboundById(id!),
    enabled: !!id,
  });

  const distributeMutation = useMutation({
    mutationFn: async () => {
      return api.post(`/api/warehouse/admin/inbounds/${id}/distribute`, {});
    },
    onSuccess: () => {
      toast.success("Items distributed successfully");
    },
    onError: () => {
      toast.error("Please try again later.");
    },
  });

  const handleSubmit = () => {
    distributeMutation.mutate();
  };

  return {
    invoice,
    loading,
    handleSubmit,
    submitting: distributeMutation.isPending,
  };
}
