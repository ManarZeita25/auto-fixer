import { useQuery } from "@tanstack/react-query";
import { getInvoicesById } from "../services/invoicesService";

export const useInvoiceDetail = (id: number) => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["invoice", id],
    queryFn: () => getInvoicesById(id),
    enabled: !!id,
  });

  return {
    data,
    isLoading,
    error: error ? (error as Error).message : null,
  };
};
