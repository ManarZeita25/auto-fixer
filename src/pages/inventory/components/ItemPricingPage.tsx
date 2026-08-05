import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
// import { Separator } from "@/components/ui/separator"
import { useItemPricing } from "../hooks/useItemPricing";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  ArrowLeft,
  Package,
  Tag,
  BarChart3,
  Clock,
  Save,
  TrendingUp,
  Boxes,
} from "lucide-react";

export function ItemPricingPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { pricing, loading, form, updateField, handleSave, saving } =
    useItemPricing(id);

  if (loading || !pricing) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-3 text-muted-foreground">
          <div className="w-8 h-8 border-2 border-current border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Loading pricing data…</span>
        </div>
      </div>
    );
  }

  const lastInbound = pricing.lastInboundDetails;

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate(-1)}
            className="gap-2 text-muted-foreground hover:text-foreground -ml-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
        </div>

        {/* Item Card */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex gap-5 items-start">
            {/* Image */}
            <div className="shrink-0">
              {pricing.image ? (
                <img
                  src={pricing.image}
                  alt={pricing.name}
                  className="w-24 h-24 object-cover rounded-lg border border-gray-100"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              ) : (
                <div className="w-24 h-24 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Package className="w-8 h-8 text-gray-300" />
                </div>
              )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-xl font-semibold text-gray-900 leading-tight">
                    {pricing.name}
                  </h1>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {pricing.quantityEn ?? "—"}
                  </p>
                </div>
                <Badge variant="secondary" className="gap-1.5 shrink-0">
                  <Boxes className="w-3 h-3" />
                  {pricing.stock} in stock
                </Badge>
              </div>

              <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-1.5 text-sm">
                <div className="flex gap-2">
                  <span className="text-muted-foreground w-24 shrink-0">
                    Code
                  </span>
                  <span className="font-medium text-gray-800">
                    {pricing.code}
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="text-muted-foreground w-24 shrink-0">
                    Barcode
                  </span>
                  <span className="font-medium text-gray-800">
                    {pricing.barcode}
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="text-muted-foreground w-24 shrink-0">
                    Serial No.
                  </span>
                  <span className="font-medium text-gray-800">
                    {pricing.serialNumber}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Last Inbound */}
        {lastInbound && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
                Last Inbound
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-x-8 gap-y-3 text-sm">
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Internal Invoice
                </p>
                <p className="font-medium text-gray-900">
                  #{lastInbound.internalInvoiceNumber ?? "—"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Invoice Date
                </p>
                <p className="font-medium text-gray-900">
                  {lastInbound.invoiceDate ?? "—"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Buy Price (incl. 15% VAT)
                </p>
                <p className="font-medium text-gray-900">
                  {lastInbound.buyPrice?.toFixed(2) ?? "—"}{" "}
                  <span className="text-muted-foreground font-normal">SAR</span>
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Incoming Invoice
                </p>
                <p className="font-medium text-gray-900">
                  #{lastInbound.incomingInvoiceNumber ?? "—"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Inbound Date
                </p>
                <p className="font-medium text-gray-900">
                  {lastInbound.inboundDate ?? "—"}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs mb-0.5">
                  Total Price (incl. 15% VAT)
                </p>
                <p className="font-medium text-gray-900">
                  {lastInbound.totalPrice?.toFixed(2) ?? "—"}{" "}
                  <span className="text-muted-foreground font-normal">SAR</span>
                </p>
              </div>
              <div className="sm:col-span-3">
                <p className="text-muted-foreground text-xs mb-0.5">Supplier</p>
                <p className="font-medium text-gray-900">
                  {lastInbound.supplierName ?? "—"}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Price Form */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Tag className="w-4 h-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Update Pricing
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                label: "Sell price",
                field: "sellPrice" as const,
                value: form.sellPrice,
              },
              {
                label: "Minimum price",
                field: "minimumPrice" as const,
                value: form.minimumPrice,
              },
              {
                label: "Discount price",
                field: "discountedPrice" as const,
                value: form.discountedPrice,
              },
            ].map(({ label, field, value }) => (
              <div key={field} className="space-y-1.5">
                <label className="text-xs font-medium text-gray-600 uppercase tracking-wide">
                  {label}
                </label>
                <div className="relative">
                  <Input
                    type="number"
                    value={value}
                    onChange={(e) => updateField(field, e.target.value)}
                    className="pr-12 bg-gray-50 border-gray-200 focus:bg-white transition-colors"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-muted-foreground">
                    SAR
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <Button
              onClick={handleSave}
              disabled={saving}
              className="gap-2 bg-gray-900 hover:bg-gray-800 text-white min-w-30"
            >
              <Save className="w-4 h-4" />
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </div>
        </div>

        {/* Pricing History */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-muted-foreground" />
            <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wide">
              Pricing History
            </h2>
            {pricing.pricingHistory.length > 0 && (
              <Badge variant="secondary" className="ml-auto text-xs">
                {pricing.pricingHistory.length} records
              </Badge>
            )}
          </div>

          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50/70 hover:bg-gray-50/70">
                <TableHead className="w-12 text-xs">#</TableHead>
                <TableHead className="text-xs">Date</TableHead>
                <TableHead className="text-xs">Min. Price</TableHead>
                <TableHead className="text-xs">Sell Price</TableHead>
                <TableHead className="text-xs">Discounted</TableHead>
                <TableHead className="text-xs">Changed By</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricing.pricingHistory.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="py-12 text-center">
                    <div className="flex flex-col items-center gap-2 text-muted-foreground">
                      <Clock className="w-6 h-6 opacity-40" />
                      <span className="text-sm">No pricing history yet</span>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                pricing.pricingHistory.map((entry, index) => (
                  <TableRow key={entry.id} className="text-sm">
                    <TableCell className="text-muted-foreground tabular-nums">
                      {index + 1}
                    </TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {entry.date}
                    </TableCell>
                    <TableCell className="font-medium tabular-nums">
                      {entry.minimumPrice}{" "}
                      <span className="text-xs text-muted-foreground font-normal">
                        SAR
                      </span>
                    </TableCell>
                    <TableCell className="font-medium tabular-nums">
                      {entry.sellPrice}{" "}
                      <span className="text-xs text-muted-foreground font-normal">
                        SAR
                      </span>
                    </TableCell>
                    <TableCell className="font-medium tabular-nums">
                      {entry.discountedPrice}{" "}
                      <span className="text-xs text-muted-foreground font-normal">
                        SAR
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-600 shrink-0">
                          {entry.changedBy?.charAt(0)?.toUpperCase() ?? "?"}
                        </div>
                        <span className="text-gray-700">{entry.changedBy}</span>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
