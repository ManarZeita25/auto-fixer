import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useInvoiceDetail } from "../hooks/UseInvoicedetail";
import { Field } from "./Field";
import {
  ORDER_STATUS_LABEL,
  PAYMENT_METHOD_LABEL,
  PAYMENT_STATUS_LABEL,
} from "../types/invoices.types";

const InvoicesDetails = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const numericId = Number(id);

  const { data: invoice, isLoading, error } = useInvoiceDetail(numericId);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error}</div>;
  }

  if (!invoice) {
    return <div>Invoice not found</div>;
  }

  return (
    <div className="space-y-6 p-6">
      {" "}
      <div className="flex items-center justify-between">
        {" "}
        <h1 className="text-2xl font-bold">Invoice #{invoice.id} </h1>
        ```
        <Button variant="outline" onClick={() => navigate(-1)}>
          Back
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Field label="Customer Name" value={invoice.customer.name} />
        <Field label="Email" value={invoice.customer.email} />
        <Field label="Phone" value={invoice.customer.phone} />
        <Field label="Storehouse" value={invoice.storehouseName} />
        <Field
          label="Order Status"
          value={ORDER_STATUS_LABEL[invoice.status]}
        />
        <Field
          label="Payment Method"
          value={PAYMENT_METHOD_LABEL[invoice.paymentMethod]}
        />
        <Field
          label="Payment Status"
          value={PAYMENT_STATUS_LABEL[invoice.paymentStatus]}
        />
        <Field label="Subtotal" value={invoice.subTotal} />
        <Field label="Discount" value={invoice.discountTotal} />
        <Field label="Tax %" value={invoice.taxPercentage} />
        <Field label="Grand Total" value={invoice.grandTotal} />
      </div>
    </div>
  );
};
export default InvoicesDetails;
