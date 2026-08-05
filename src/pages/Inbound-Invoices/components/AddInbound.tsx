import { Controller } from "react-hook-form";
import { format } from "date-fns";
import { CalendarIcon, Camera } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select";
import { useAddInbound } from "../hooks/useAddInbound";
import { useNavigate } from "react-router-dom";
import { usePermissions } from "@/permissions/hooks/usePermissions";

const fieldClass =
  "h-11 w-full border border-gray-200 rounded-md shadow-sm bg-white focus:ring-2 focus:ring-teal-600 focus:border-teal-600 transition";

export function AddInbound() {
  const navigate = useNavigate();
  const { hasAction } = usePermissions();

  const onBack = () => {
    navigate("/inbound-invoices");
  };

  const {
    form,
    suppliers,
    file,
    preview,
    loading,
    handleFileChange,
    onSubmit,
  } = useAddInbound(onBack);

  const {
    register,
    control,
    handleSubmit,
    formState: { errors },
  } = form;

  if (!hasAction("wh_inbound", "create")) {
    return <div>You don't have access to this page.</div>;
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 max-w-4xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-3xl font-semibold text-gray-900 tracking-tight">
          Adding New Inbound
        </h1>
        <hr className="mt-3 border-dashed border-gray-300" />
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Controller
            name="supplier"
            control={control}
            render={({ field }) => (
              <Select
                value={field.value?.toString() || ""}
                onValueChange={(value) => field.onChange(value)}
              >
                <SelectTrigger
                  className={`${fieldClass} min-h-11 flex items-center`}
                >
                  <SelectValue placeholder="Select Supplier" />
                </SelectTrigger>

                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Suppliers</SelectLabel>

                    {suppliers.map((s) => (
                      <SelectItem key={s.id} value={s.id.toString()}>
                        {s.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            )}
          />

          {errors.supplier && (
            <p className="text-red-500 text-sm mt-1">
              {errors.supplier.message}
            </p>
          )}
        </div>

        <div>
          <Input
            placeholder="Incoming invoice number"
            className={fieldClass}
            {...register("incomingInvoiceNumber")}
          />
          {errors.incomingInvoiceNumber && (
            <p className="text-red-500 text-sm mt-1">
              {errors.incomingInvoiceNumber.message}
            </p>
          )}
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Input
            placeholder="Internal invoice number"
            className={fieldClass}
            {...register("internalInvoiceNumber")}
          />
          {errors.internalInvoiceNumber && (
            <p className="text-red-500 text-sm mt-1">
              {errors.internalInvoiceNumber.message}
            </p>
          )}
        </div>

        <div>
          <Controller
            name="invoiceDate"
            control={control}
            render={({ field }) => (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className={`${fieldClass} justify-between text-left font-normal`}
                  >
                    <div className="flex flex-col items-start">
                      <span className="text-xs text-gray-400">
                        Invoice date
                      </span>
                      <span>
                        {field.value
                          ? format(field.value, "dd/MM/yy")
                          : "DD/MM/YY"}
                      </span>
                    </div>
                    <CalendarIcon className="h-4 w-4 text-gray-400" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                  />
                </PopoverContent>
              </Popover>
            )}
          />
          {errors.invoiceDate && (
            <p className="text-red-500 text-sm mt-1">
              {errors.invoiceDate.message}
            </p>
          )}
        </div>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        <div>
          <Controller
            name="inboundDate"
            control={control}
            render={({ field }) => (
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    type="button"
                    variant="outline"
                    className={`${fieldClass} justify-between text-left font-normal`}
                  >
                    <div className="flex flex-col items-start">
                      <span className="text-xs text-gray-400">
                        Inbound date
                      </span>
                      <span>
                        {field.value
                          ? format(field.value, "dd/MM/yy")
                          : "DD/MM/YY"}
                      </span>
                    </div>
                    <CalendarIcon className="h-4 w-4 text-gray-400" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                  />
                </PopoverContent>
              </Popover>
            )}
          />
          {errors.inboundDate && (
            <p className="text-red-500 text-sm mt-1">
              {errors.inboundDate.message}
            </p>
          )}
        </div>

        {/* Upload */}
        <div className="space-y-2">
          <p className="text-sm font-medium text-gray-700">
            Upload invoice image or PDF
          </p>
          <Controller
            name="invoiceFile"
            control={control}
            render={({ field }) => (
              <label className="flex flex-col items-center justify-center w-full h-44 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-teal-500 transition bg-gray-50">
                <input
                  type="file"
                  accept="image/*,.pdf"
                  className="hidden"
                  onChange={(e) => {
                    field.onChange(e.target.files);
                    handleFileChange(e);
                  }}
                />
                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <Camera className="w-8 h-8 text-gray-400" />
                )}
              </label>
            )}
          />
          {errors.invoiceFile && (
            <p className="text-red-500 text-sm mt-1">
              {errors.invoiceFile.message}
            </p>
          )}
          {file && !preview && (
            <p className="text-xs text-gray-500 truncate w-48">{file.name}</p>
          )}
        </div>

        <div className="md:col-span-2 flex justify-end">
          <Button
            type="submit"
            disabled={loading}
            className="bg-teal-700 hover:bg-teal-800 text-white px-8 py-5"
          >
            {loading ? "Saving..." : "Add New Inbound"}
          </Button>
        </div>
      </div>
    </form>
  );
}
