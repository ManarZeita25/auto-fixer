import { useState } from "react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getRequestById,
  assignRequest,
  approveRequest,
  updateRequestQuantity,
  deleteRequest,
} from "../services/requestsService";

export const useRequestDetail = (id: number) => {
  const queryClient = useQueryClient();
  const [quantity, setQuantity] = useState<number | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["request", id],
    queryFn: () => getRequestById(id),
    enabled: !!id,
  });

  const currentQuantity = quantity ?? data?.quantity ?? 0;

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ["request", id] });
    queryClient.invalidateQueries({ queryKey: ["requests"] });
  };

  const assignMutation = useMutation({
    mutationFn: () => assignRequest(id),
    onSuccess: () => {
      toast.success("Request assigned successfully");
      invalidate();
    },
    onError: (error: Error) => {
      toast.error(`Failed to assign: ${error.message}`);
    },
  });

  const approveMutation = useMutation({
    mutationFn: () => approveRequest(id),
    onSuccess: () => {
      toast.success("Request approved successfully");
      invalidate();
    },
    onError: (error: Error) => {
      toast.error(`Failed to approve: ${error.message}`);
    },
  });

  const updateQuantityMutation = useMutation({
    mutationFn: (qty: number) => updateRequestQuantity(id, qty),
    onSuccess: () => {
      toast.success("Quantity updated successfully");
      setQuantity(null);
      invalidate();
    },
    onError: (error: Error) => {
      toast.error(`Failed to update quantity: ${error.message}`);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => deleteRequest(id),
    onSuccess: () => {
      toast.success("Request deleted successfully");
    },
    onError: (error: Error) => {
      toast.error(`Failed to delete: ${error.message}`);
    },
  });

  const isAssigned = data?.isAssigned ?? false;
  const isApproved = data?.isApproved ?? false;

  const allDisabled = isApproved;
  const canAssign = !isAssigned && !isApproved;
  const canUpdateQuantity = !isApproved;
  const canApprove = isAssigned && !isApproved;
  const canDelete = isAssigned && !isApproved;

  const isMutating =
    assignMutation.isPending ||
    approveMutation.isPending ||
    updateQuantityMutation.isPending ||
    deleteMutation.isPending;

  return {
    data,
    isLoading,
    error: error ? (error as Error).message : null,

    currentQuantity,
    setQuantity,

    canAssign,
    canUpdateQuantity,
    canApprove,
    canDelete,
    allDisabled,
    isMutating,

    assign: assignMutation.mutate,
    approve: approveMutation.mutate,
    updateQuantity: updateQuantityMutation.mutate,
    deleteRequest: deleteMutation.mutate,
    isDeleted: deleteMutation.isSuccess,
  };
};
