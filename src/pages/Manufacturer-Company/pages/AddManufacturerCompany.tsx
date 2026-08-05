// pages/AddManufacturerCompany.tsx
import { useState } from "react";
import { useAddManufacturerCompany } from "../hooks/useAddManufacturerCompany";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Loader2, UploadCloud } from "lucide-react";
import { FieldWrapper } from "@/components/ui/FieldWrapper";

export function AddManufacturerCompany() {
  const { form, onSubmit, isPending, errors } = useAddManufacturerCompany();
  const { register, setValue } = form;
  const [preview, setPreview] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-2xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            Add Manufacturer Company
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Fill in the details to create a new manufacturer company
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          <form onSubmit={onSubmit} className="space-y-6">
            <FieldWrapper label="الاسم بالعربي" error={errors.NameAr?.message}>
              <Input
                {...register("NameAr")}
                placeholder="مثال: شركة الخليج"
                dir="rtl"
                className="h-11"
              />
            </FieldWrapper>

            <FieldWrapper
              label="Name in English"
              error={errors.NameEn?.message}
            >
              <Input
                {...register("NameEn")}
                placeholder="e.g. Gulf Company"
                className="h-11"
              />
            </FieldWrapper>

            <FieldWrapper
              label="Description (EN)"
              error={errors.DescriptionEn?.message}
            >
              <Input
                {...register("DescriptionEn")}
                placeholder="e.g. Leading manufacturer..."
                className="h-11"
              />
            </FieldWrapper>

            <FieldWrapper
              label="الوصف بالعربي"
              error={errors.DescriptionAr?.message}
            >
              <Input
                {...register("DescriptionAr")}
                placeholder="مثال: شركة رائدة في..."
                dir="rtl"
                className="h-11"
              />
            </FieldWrapper>

            <div className="border-t border-gray-100" />

            {/* Logo Upload */}
            <FieldWrapper label="Logo" error={errors.Logo?.message}>
              <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-teal-400 hover:bg-teal-50 transition-colors">
                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="h-full w-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-gray-400">
                    <UploadCloud className="h-8 w-8" />
                    <span className="text-sm">Click to upload logo</span>
                    <span className="text-xs">PNG, JPG, WebP up to 5MB</span>
                  </div>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
  const file = e.target.files?.[0];
  console.log("File selected:", file); // هل ده بيطبع File object حقيقي؟
  if (!file) return;
  setValue("Logo", file, { shouldValidate: true });
  setPreview(URL.createObjectURL(file));
}}
                />
              </label>
            </FieldWrapper>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="submit"
                disabled={isPending}
                className="px-8 h-11 bg-teal-700 hover:bg-teal-800 text-white rounded-lg font-medium transition-colors"
              >
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  "Save"
                )}
              </Button>
              <Button
                type="button"
                variant="ghost"
                className="px-6 h-11 text-gray-500 hover:text-gray-700"
                onClick={() => {
                  setPreview(null);
                  window.history.back();
                }}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}