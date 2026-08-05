import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useDistributeInbound } from "../hooks/useDistributeInbound";
import { usePermissions } from "@/permissions/hooks/usePermissions";
import { ArrowLeft, Loader2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export function DistributeInboundInvoice() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { hasAction } = usePermissions();

  const onBack = () => {
    navigate("/inbound-invoices");
  };

  const { invoice, loading, handleSubmit, submitting } = useDistributeInbound(
    id ? Number(id) : undefined,
  );

  if (!hasAction("wh_inbound", "manage_request")) {
    return <div>You don't have access to this page.</div>;
  }

  if (loading || !invoice) {
    return (
      <div className="flex items-center justify-center py-10 gap-2 text-orange-500">
        <Loader2 className="animate-spin h-5 w-5" />
        <span className="text-sm font-medium">Loading...</span>
      </div>
    );
  }

  return (
    <div className="p-2 space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 pb-4 border-b">
        <Button
          variant="ghost"
          size="icon"
          onClick={onBack}
          className="rounded-full"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div>
          <h2 className="text-lg font-semibold">
            Internal Invoice #{invoice.internalInvoiceNumber}
          </h2>
          <p className="text-sm text-muted-foreground">
            Distribute inbound items
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-lg border">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              <TableHead className="text-gray-500 uppercase text-xs">
                #
              </TableHead>
              <TableHead className="text-gray-500 uppercase text-xs">
                Name
              </TableHead>
              <TableHead className="text-gray-500 uppercase text-xs">
                Barcode
              </TableHead>
              <TableHead className="text-gray-500 uppercase text-xs">
                Expiration Date
              </TableHead>
              <TableHead className="text-gray-500 uppercase text-xs text-center">
                QTY
              </TableHead>
              <TableHead className="text-gray-500 uppercase text-xs text-center">
                Remaining Qty
              </TableHead>
              <TableHead className="text-gray-500 uppercase text-xs text-right">
                Item Price
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoice.inboundDetails.map((detail, index) => (
              <TableRow
                key={detail.id}
                className="hover:bg-gray-50 transition-colors"
              >
                <TableCell>{index + 1}</TableCell>
                <TableCell className="font-medium">
                  {detail.inventoryItem.name}
                </TableCell>
                <TableCell className="text-gray-500">
                  {detail.inventoryItem.barcode}
                </TableCell>
                <TableCell className="text-gray-500">
                  {detail.expirationDate}
                </TableCell>
                <TableCell className="text-center">{detail.qty}</TableCell>
                <TableCell className="text-center">
                  {detail.remainingQty}
                </TableCell>
                <TableCell className="text-right">
                  {detail.price.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Summary + Action */}
      <div className="flex justify-end">
        <div className="w-full max-w-xs space-y-3 bg-gray-50 rounded-lg border p-4">
          <div className="flex justify-between text-sm text-gray-600">
            <span>Total QTY</span>
            <span className="font-medium text-gray-900">
              {invoice.totalQuantity}
            </span>
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            <span>Subtotal</span>
            <span className="font-medium text-gray-900">
              {invoice.subTotal.toFixed(2)} SAR
            </span>
          </div>
          <div className="flex justify-between text-base font-bold border-t pt-3">
            <span>Total</span>
            <span className="text-orange-600">
              {invoice.grandTotal.toFixed(2)} SAR
            </span>
          </div>

          <Button
            size="lg"
            className="w-full bg-orange-500 hover:bg-orange-600 text-white mt-2"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Distributing...
              </span>
            ) : (
              "Confirm Distribution"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
