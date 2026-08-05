import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { FieldWrapper } from "@/components/ui/FieldWrapper";
import { X } from "lucide-react";
import { useAddMeasurementUnit } from "../hooks/useAddMeasurementUnit";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function AddMeasurementUnitModal({ isOpen, onClose }: Props) {
  const { form, onSubmit, isPending, errors } = useAddMeasurementUnit();
  const { register, reset } = form;

  if (!isOpen) return null;

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-xl p-8 relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-lg font-semibold text-gray-800 mb-6">
          Add new Measurement Unit
        </h2>

        <form onSubmit={onSubmit} className="space-y-4">
          <FieldWrapper label="Name (EN)" error={errors.nameEn?.message}>
            <Input
              {...register("nameEn")}
              placeholder="name in English"
              className="h-14 text-base"
            />
          </FieldWrapper>

          <FieldWrapper label="Name (AR)" error={errors.nameAr?.message}>
            <Input
              {...register("nameAr")}
              placeholder="ادخل الاسم بالعربية"
              dir="rtl"
              className="h-14 text-base"
            />
          </FieldWrapper>

          <Button
            type="submit"
            disabled={isPending}
            className="mt-2 px-8 h-11 bg-teal-700 hover:bg-teal-800 text-white rounded-lg font-medium"
          >
            {isPending ? "Saving..." : "save"}
          </Button>
        </form>
      </div>
    </div>
  );
}
