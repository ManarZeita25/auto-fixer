import { addMeasurementUnits } from "./../services/MeasurementUnitService";
import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { zodResolver } from "@hookform/resolvers/zod";
import { MeasurementUnitsSchema } from "../schemas/MeasurementUnitsSchema";
import type { MeasurementUnitsFormValues } from "../types/MeasurementUnit";

export const useAddMeasurementUnit = () => {
  const queryClient = useQueryClient();

  const form = useForm<MeasurementUnitsFormValues>({
    resolver: zodResolver(MeasurementUnitsSchema),
    defaultValues: {
      nameAr: "",
      nameEn: "",
    },
  });

  const mutation = useMutation({
    mutationFn: addMeasurementUnits,
    onSuccess: () => {
      toast.success("Measurement unit added successfully");
      queryClient.invalidateQueries({ queryKey: ["measurementUnits"] });
      form.reset();
    },
    onError: () => {
      toast.error("Failed to add measurement unit");
    },
  });

  const onSubmit = form.handleSubmit((values) => {
    mutation.mutate(values);
  });

  return {
    form,
    onSubmit,
    isPending: mutation.isPending,
    errors: form.formState.errors,
  };
};
