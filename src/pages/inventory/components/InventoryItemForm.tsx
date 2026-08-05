import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Barcode, Loader2, UploadCloud } from "lucide-react";
import { useInventoryItemForm } from "../hooks/useInventoryItemForm";
import { FieldWrapper } from "@/components/ui/FieldWrapper";

export function InventoryItemForm() {
  const navigate = useNavigate();
  const {
    form,
    isEdit,
    existingImage,
    updateField,
    imageFile,
    setImageFile,
    companies,
    suppliers,
    categories,
    measurements,
    handleSave,
    saving,
  } = useInventoryItemForm();

  const previewImage = imageFile
    ? URL.createObjectURL(imageFile)
    : (existingImage ?? null);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">
            {isEdit ? "Edit Inventory Item" : "Add Inventory Item"}
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            {isEdit
              ? "Update the inventory item details"
              : "Fill in the details to create a new inventory item"}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
          {/* Image Upload */}
          <FieldWrapper label="Item Image">
            <label className="flex flex-col items-center justify-center w-full h-36 border-2 border-dashed border-gray-200 rounded-xl cursor-pointer hover:border-teal-400 hover:bg-teal-50 transition-colors">
              {previewImage ? (
                <img
                  src={previewImage}
                  alt="Item"
                  className="h-full w-full object-cover rounded-xl"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-gray-400">
                  <UploadCloud className="h-8 w-8" />
                  <span className="text-sm">Click to upload image</span>
                  <span className="text-xs">PNG, JPG, WebP up to 5MB</span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </FieldWrapper>

          <div className="border-t border-gray-100" />

          {/* Row 1: Serial Number / Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldWrapper label="Serial Number">
              <Input
                value={form.serialNumber}
                onChange={(e) => updateField("serialNumber", e.target.value)}
                className="h-11"
              />
            </FieldWrapper>
            <FieldWrapper label="Name">
              <Input
                value={form.name}
                onChange={(e) => updateField("name", e.target.value)}
                className="h-11"
              />
            </FieldWrapper>
          </div>

          {/* Row 2: Company / Model Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldWrapper label="Select Company">
              <Select
                value={form.manufacturerCompanyId}
                onValueChange={(v) => updateField("manufacturerCompanyId", v)}
              >
                <SelectTrigger className="h-11 bg-gray-50 border-gray-200">
                  <SelectValue placeholder="Select company" />
                </SelectTrigger>
                <SelectContent>
                  {companies.map((c) => (
                    <SelectItem key={c.id} value={c.id.toString()}>
                      {c.nameEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldWrapper>
            <FieldWrapper label="Item Name">
              <Input
                value={form.modelName}
                onChange={(e) => updateField("modelName", e.target.value)}
                className="h-11"
              />
            </FieldWrapper>
          </div>

          {/* Row 3: Specific / Barcode */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldWrapper label="Specific">
              <Input
                value={form.specific}
                onChange={(e) => updateField("specific", e.target.value)}
                className="h-11"
              />
            </FieldWrapper>
            <FieldWrapper label="Barcode">
              <div className="relative">
                <Input
                  value={form.barcode}
                  onChange={(e) => updateField("barcode", e.target.value)}
                  className="h-11 pr-9"
                />
                <Barcode className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
              </div>
            </FieldWrapper>
          </div>

          {/* Row 4: Category / Supplier */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldWrapper label="Select Category">
              <Select
                value={form.categoryId}
                onValueChange={(v) => updateField("categoryId", v)}
              >
                <SelectTrigger className="h-11 bg-gray-50 border-gray-200">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id.toString()}>
                      {c.nameEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldWrapper>
            <FieldWrapper label="Select Supplier">
              <Select
                value={form.supplierId}
                onValueChange={(v) => updateField("supplierId", v)}
              >
                <SelectTrigger className="h-11 bg-gray-50 border-gray-200">
                  <SelectValue placeholder="Select supplier" />
                </SelectTrigger>
                <SelectContent>
                  {suppliers.map((s) => (
                    <SelectItem key={s.id} value={s.id.toString()}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldWrapper>
          </div>

          {/* Row 5: Measurement / QTY */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FieldWrapper label="Select Measurement">
              <Select
                value={form.measurementCodeId}
                onValueChange={(v) => updateField("measurementCodeId", v)}
              >
                <SelectTrigger className="h-11 bg-gray-50 border-gray-200">
                  <SelectValue placeholder="Select measurement" />
                </SelectTrigger>
                <SelectContent>
                  {measurements.map((m) => (
                    <SelectItem key={m.id} value={m.id.toString()}>
                      {m.nameEn}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FieldWrapper>
            <FieldWrapper label="QTY">
              <Input
                type="number"
                min={1}
                value={form.qty}
                onChange={(e) => updateField("qty", Number(e.target.value))}
                className="h-11"
              />
            </FieldWrapper>
          </div>

          {/* Description */}
          <FieldWrapper label="Description">
            <Textarea
              rows={4}
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              className="resize-none"
            />
          </FieldWrapper>

          <div className="border-t border-gray-100" />

          {/* Is Active */}
          <div className="flex items-center gap-2">
            <Checkbox
              checked={form.isActive}
              onCheckedChange={(checked) => updateField("isActive", !!checked)}
            />
            <span className="text-sm text-gray-600">Is active</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
            <Button
              type="button"
              disabled={saving}
              onClick={handleSave}
              className="px-8 h-11 bg-teal-700 hover:bg-teal-800 text-white rounded-lg font-medium transition-colors"
            >
              {saving ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : isEdit ? (
                "Update"
              ) : (
                "Save"
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              className="px-6 h-11 text-gray-500 hover:text-gray-700"
              onClick={() => navigate("/inventory")}
            >
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
