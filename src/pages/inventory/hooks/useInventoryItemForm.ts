import { useState, useMemo } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { AxiosError } from "axios";
import {
  createInventoryItem,
  updateInventoryItem,
  getInventoryItemById,
  getManufacturerCompanies,
  getSuppliers,
  getCategories,
  getMeasurementCodes,
} from "../services/inventoryService";

const emptyForm = {
  serialNumber: "",
  name: "",
  modelName: "",
  specific: "",
  barcode: "",
  description: "",
  isActive: true,
  qty: 1,
  manufacturerCompanyId: "",
  supplierId: "",
  categoryId: "",
  measurementCodeId: "",
};

type FormState = typeof emptyForm;

export function useInventoryItemForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [overrides, setOverrides] = useState<Partial<FormState>>({});
  const [imageFile, setImageFile] = useState<File | null>(null);

  const { data: itemData } = useQuery({
    queryKey: ["inventory-item", id],
    queryFn: () => getInventoryItemById(Number(id)),
    enabled: isEdit,
  });

  // بدل useEffect — بيتحسب تلقائي لما itemData تتغير
  const baseForm = useMemo<FormState>(() => {
    if (!itemData) return emptyForm;
    return {
      serialNumber: itemData.serialNumber ?? "",
      name: itemData.name ?? "",
      modelName: itemData.modelName ?? "",
      specific: itemData.specific ?? "",
      barcode: itemData.barcode ?? "",
      description: itemData.description ?? "",
      isActive: itemData.isActive ?? true,
      qty: 1,
      manufacturerCompanyId: String(itemData.manufacturerCompany?.id ?? ""),
      supplierId: String(itemData.supplier?.id ?? ""),
      categoryId: String(itemData.category?.id ?? ""),
      measurementCodeId: String(itemData.measurementCode?.id ?? ""),
    };
  }, [itemData]);

  // دمج الـ base مع أي تعديلات المستخدم عملها
  const form: FormState = { ...baseForm, ...overrides };

  const existingImage = itemData?.image ?? null;

  const { data: companies = [] } = useQuery({
    queryKey: ["manufacturer-companies"],
    queryFn: getManufacturerCompanies,
  });

  const { data: suppliers = [] } = useQuery({
    queryKey: ["suppliers"],
    queryFn: getSuppliers,
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const { data: measurements = [] } = useQuery({
    queryKey: ["measurement-codes"],
    queryFn: getMeasurementCodes,
  });

  const updateField = (field: keyof FormState, value: unknown) => {
    setOverrides((prev) => ({ ...prev, [field]: value }));
  };

  const buildFormData = () => {
    const formData = new FormData();
    formData.append("SerialNumber", form.serialNumber);
    formData.append("Name", form.name);
    formData.append("ModelName", form.modelName);
    formData.append("Specific", form.specific);
    formData.append("Barcode", form.barcode);
    formData.append("Description", form.description);
    formData.append("IsActive", String(form.isActive));
    formData.append("ManufactureCompanyId", form.manufacturerCompanyId);
    formData.append("SupplierId", form.supplierId);
    formData.append("CategoryId", form.categoryId);
    formData.append("MeasurementCodeId", form.measurementCodeId);
    formData.append("Qty", String(form.qty));
    if (imageFile) formData.append("Image", imageFile);
    return formData;
  };

  const mutation = useMutation({
    mutationFn: () => {
      const formData = buildFormData();
      return isEdit
        ? updateInventoryItem(Number(id), formData)
        : createInventoryItem(formData);
    },
    onSuccess: () => {
      toast.success(
        isEdit ? "Item updated successfully" : "Item created successfully",
      );
      navigate("/inventory");
    },
    onError: (error: AxiosError<{ message: string }>) => {
      const msg = error?.response?.data?.message ?? "Something went wrong";
      toast.error(msg);
    },
  });

  const handleSave = () => {
    if (!form.name.trim() || !form.serialNumber.trim()) {
      toast.error("Please fill in required fields");
      return;
    }
    mutation.mutate();
  };

  return {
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
    saving: mutation.isPending,
  };
}
