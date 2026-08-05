import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { toast } from "sonner";
import { inboundSchema } from "../schema/inboundSchema";
import type { InboundFormData } from "../types/inbounds";
import { getSuppliers, createInbound } from "../services/inboundService";

export const useAddInbound = (onBack: () => void) => {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { data: suppliers = [] } = useQuery({
    queryKey: ["suppliers"],
    queryFn: getSuppliers,
  });

  const form = useForm<InboundFormData>({
    resolver: zodResolver(inboundSchema),
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      setFile(selected);
      setPreview(
        selected.type.startsWith("image/")
          ? URL.createObjectURL(selected)
          : null,
      );
    }
  };

  const onSubmit = async (data: InboundFormData) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("SupplierId", data.supplier);
      formData.append("IncomingInvoiceNumber", data.incomingInvoiceNumber);
      formData.append("InternalInvoiceNumber", data.internalInvoiceNumber);
      formData.append("InvoiceDate", format(data.invoiceDate, "yyyy-MM-dd"));
      formData.append("InboundDate", format(data.inboundDate, "yyyy-MM-dd"));
      if (file) formData.append("InvoiceFile", file);
      await createInbound(formData);
      toast.success("Inbound created successfully");
      onBack();
    } catch {
      toast.error("Failed to create inbound");
    } finally {
      setLoading(false);
    }
  };

  return {
    form,
    suppliers,
    file,
    preview,
    loading,
    handleFileChange,
    onSubmit,
  };
};
