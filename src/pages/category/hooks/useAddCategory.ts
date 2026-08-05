import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { addCategory } from "../services/categoryService";
import { categorySchema } from "../schemas/Categoryschema";
import { zodResolver } from "@hookform/resolvers/zod";
import type { CategoryFormValues } from "../types/category";

export const useAddCategory = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(categorySchema),
    defaultValues: {
      NameAr: "",
      NameEn: "",
      Image: undefined as unknown as File,
    },
  });

  const mutation = useMutation({
    mutationFn: addCategory,
    onSuccess: () => {
      toast.success("Category added successfully");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      navigate("/category");
    },
    onError: () => {
      toast.error("Failed to add category");
    },
  });

  const onSubmit = form.handleSubmit((values: CategoryFormValues) => {
    mutation.mutate(values);
  });

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
    errors: form.formState.errors,
  };
};
