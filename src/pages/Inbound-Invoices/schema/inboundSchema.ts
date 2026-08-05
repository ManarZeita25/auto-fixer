// inboundSchema.ts
import { z } from "zod";

export const inboundSchema = z.object({
  supplier: z.string().min(1, "Supplier is require"),
  incomingInvoiceNumber: z
    .string()
    .min(1, "Incoming invoice number is required"),
  internalInvoiceNumber: z
    .string()
    .min(1, "Internal invoice number is required"),
  invoiceDate: z.date({ message: "Invoice date is required" }),
  inboundDate: z.date({ message: "Inbound date is required" }),
  invoiceFile: z.custom<FileList>(
    (val) => val instanceof FileList && val.length > 0,
    {
      message: "Invoice file is required",
    },
  ),
});
