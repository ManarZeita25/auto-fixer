// hooks/useAddManufacturerCompany.ts
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { isAxiosError } from "axios";
import { zodResolver } from "@hookform/resolvers/zod";
import { manufacturerCompanySchema } from "../schemas/ManufacturerCompany";
import type { ManufacturerCompanyFormValues } from "../types/ManufacturerCompany";
import { addManufacturerCompany } from "../services/ManufacturerCompanyService";

export const useAddManufacturerCompany = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const form = useForm<ManufacturerCompanyFormValues>({
    resolver: zodResolver(manufacturerCompanySchema),
    defaultValues: {
      NameAr: "",
      NameEn: "",
      Logo: undefined as unknown as File,
      DescriptionEn: "",
      DescriptionAr: "",
    },
  });

  const mutation = useMutation({
    mutationFn: addManufacturerCompany,
    onSuccess: () => {
      toast.success("Manufacturer company added successfully");
      queryClient.invalidateQueries({ queryKey: ["manufacturerCompanies"] });
      navigate("/manufacturer-company");
    },
    onError: (error) => {
      const message = isAxiosError<{ message?: string }>(error)
        ? (error.response?.data?.message ??
          "Failed to add manufacturer company")
        : "Failed to add manufacturer company";
      toast.error(message);
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    console.log("FORM VALUES BEFORE SUBMIT:", values); // 🔍 ضيف ده

    mutation.mutate(values);
  });

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
    errors: form.formState.errors,
  };
};
