import { useState, Fragment } from "react";
import { useInbound } from "./hooks/useInbound";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/layouts/PageHeader";
import { useNavigate } from "react-router-dom";
import { usePermissions } from "@/permissions/hooks/usePermissions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Loader2, Plus, Minus } from "lucide-react";
import { TablePagination } from "@/layouts/TablePagination";

export function Inbound() {
  const navigate = useNavigate();
  const { hasAction } = usePermissions();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const {
    data,
    loading,
    pageIndex,
    totalPages,
    totalCount,
    searchKey,
    handleSearch,
    handlePageChange,
  } = useInbound();

  const toggleExpand = (id: number) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  // حماية الصفحة كاملة: لازم صلاحية view على wh_inbound
  if (!hasAction("wh_inbound", "view")) {
    return <div>You don't have access to this page.</div>;
  }

  const canCreate = hasAction("wh_inbound", "create");
  const canManageRequest = hasAction("wh_inbound", "manage_request");

  return (
    <div className="p-2 space-y-4">
      {/* Header */}
      <PageHeader
        title="Inbound Invoices"
        searchKey={searchKey}
        onSearch={handleSearch}
        buttonLabel="New Inbound"
        onButtonClick={() => navigate("/inbound-invoices/add")}
        showButton={canCreate}
      />

      {/* Total */}
      <div className="flex items-center gap-2 text-orange-500">
        <span className="text-sm font-medium">Total</span>
        <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">
          {totalCount}
        </span>
      </div>

      {/* Table */}
      {loading ? (
        <div className="flex items-center justify-center py-10 gap-2 text-orange-500">
          <Loader2 className="animate-spin h-5 w-5" />
          <span className="text-sm font-medium">Loading...</span>
        </div>
      ) : data.length === 0 ? (
        <div className="text-center py-10 text-gray-400">No data found</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader className="bg-gray-200">
              <TableRow>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center w-8" />
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  #
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Internal Invoice
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Inbound Date
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Supplier
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Incoming Invoice Number
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Invoice Date
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Buy Price
                </TableHead>
                {canManageRequest && (
                  <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                    Actions
                  </TableHead>
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((inbound) => {
                const isExpanded = expandedId === inbound.id;

                return (
                  <Fragment key={inbound.id}>
                    <TableRow className="hover:bg-gray-50 transition-colors">
                      <TableCell className="text-center">
                        <button
                          type="button"
                          onClick={() => toggleExpand(inbound.id)}
                          className="inline-flex items-center justify-center h-6 w-6 rounded-full border border-gray-300 text-gray-500 hover:bg-orange-100"
                        >
                          {isExpanded ? (
                            <Minus className="h-3 w-3" />
                          ) : (
                            <Plus className="h-3 w-3" />
                          )}
                        </button>
                      </TableCell>

                      <TableCell className="text-gray-500 text-center">
                        {inbound.id}
                      </TableCell>

                      <TableCell className="text-gray-600 text-center">
                        {inbound.internalInvoiceNumber}
                      </TableCell>

                      <TableCell className="text-gray-500 text-center">
                        {inbound.inboundDate}
                      </TableCell>

                      <TableCell className="text-center">
                        {inbound.supplier}
                      </TableCell>

                      <TableCell className="text-gray-500 text-center">
                        {inbound.incomingInvoiceNumber}
                      </TableCell>

                      <TableCell className="text-gray-500 text-center">
                        {inbound.invoiceDate}
                      </TableCell>

                      <TableCell className="text-right font-medium">
                        ${inbound.grandTotal.toFixed(2)}
                      </TableCell>

                      {canManageRequest && (
                        <TableCell className="text-center">
                          <Button
                            className="bg-green-600 border-green-600 hover:bg-transparent hover:text-green-600"
                            onClick={() =>
                              navigate(
                                `/distribute-inbound-invoices/${inbound.id}`,
                              )
                            }
                          >
                            Distribution
                          </Button>
                        </TableCell>
                      )}
                    </TableRow>

                    {isExpanded && (
                      <TableRow className="bg-gray-50">
                        <TableCell
                          colSpan={canManageRequest ? 9 : 8}
                          className="p-0"
                        >
                          <div className="px-6 py-4">
                            <div className="rounded-md border bg-white overflow-hidden">
                              <Table>
                                <TableHeader className="bg-orange-50">
                                  <TableRow>
                                    <TableHead>Qty</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead>Expiration Date</TableHead>
                                    <TableHead>Inventory Item ID</TableHead>
                                  </TableRow>
                                </TableHeader>

                                <TableBody>
                                  {inbound.inboundDetails.map((detail) => (
                                    <TableRow key={detail.id}>
                                      <TableCell>{detail.qty}</TableCell>
                                      <TableCell>
                                        {detail.price.toFixed(2)}
                                      </TableCell>
                                      <TableCell>
                                        {detail.expirationDate}
                                      </TableCell>
                                      <TableCell>
                                        {detail.inventoryItem.id}
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </div>
                          </div>
                        </TableCell>
                      </TableRow>
                    )}
                  </Fragment>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Pagination */}
      <TablePagination
        pageIndex={pageIndex}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
