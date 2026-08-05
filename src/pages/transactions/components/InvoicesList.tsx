import { useNavigate } from "react-router-dom";
import {
  Loader2,
  AlertCircle,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useInvoices } from "../hooks/UseInvoices";
import {
  ORDER_STATUS_LABEL,
  ORDER_STATUS_COLOR,
  OrderStatus,
} from "../types/invoices.types";

export function InvoicesList() {
  const navigate = useNavigate();

  const {
    orders,
    totalPages,
    totalCount,
    isLoading,
    error,
    pageIndex,
    setPageIndex,
    searchKey,
    statusFilter,
    handleSearch,
    handleStatusChange,
  } = useInvoices();

  return (
    <div className="p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
        <span className="text-sm text-gray-500">{totalCount} total</span>
      </div>

      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <input
            type="text"
            placeholder="Search here"
            value={searchKey}
            onChange={(e) => handleSearch(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1e4d5c]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) =>
            handleStatusChange(
              e.target.value === ""
                ? ""
                : (Number(e.target.value) as OrderStatus),
            )
          }
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-[#1e4d5c]"
        >
          <option value="">All statuses</option>
          {Object.values(OrderStatus)
            .filter((v) => typeof v === "number")
            .map((s) => (
              <option key={s} value={s}>
                {ORDER_STATUS_LABEL[s as OrderStatus]}
              </option>
            ))}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-100 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
          </div>
        ) : error ? (
          <div className="flex items-center gap-2 p-6 text-red-600">
            <AlertCircle className="h-5 w-5" />
            <span>{error}</span>
          </div>
        ) : orders.length === 0 ? (
          <div className="flex items-center justify-center h-64 text-gray-400 text-sm">
            No orders found
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-6 py-4 text-gray-500 font-medium">
                  Order No.
                </th>
                <th className="text-left px-6 py-4 text-gray-500 font-medium">
                  Customer Name
                </th>
                <th className="text-left px-6 py-4 text-gray-500 font-medium">
                  Area
                </th>
                <th className="text-left px-6 py-4 text-gray-500 font-medium">
                  Issue Date
                </th>
                <th className="text-left px-6 py-4 text-gray-500 font-medium">
                  Amount
                </th>
                <th className="text-left px-6 py-4 text-gray-500 font-medium">
                  Status
                </th>
                <th className="text-left px-6 py-4 text-gray-500 font-medium">
                  Action
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-50 last:border-0"
                >
                  <td className="px-6 py-4 text-gray-900">{order.id}</td>
                  <td className="px-6 py-4 text-gray-700">
                    {order.customer.name}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {order.customer.address ?? order.customer.areaName ?? "—"}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {order.createdAt.replace("T", " ").slice(0, 19)}
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {order.grandTotal.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${ORDER_STATUS_COLOR[order.status]}`}
                    >
                      {ORDER_STATUS_LABEL[order.status] ?? order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      onClick={() => navigate(`/invoices/${order.id}`)}
                      className="text-[#1e4d5c] hover:text-[#163d4a] transition-colors"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={() => setPageIndex((p) => Math.max(1, p - 1))}
            disabled={pageIndex === 1}
            className="p-1.5 rounded border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setPageIndex(page)}
              className={`w-8 h-8 rounded text-sm font-medium transition-colors ${
                page === pageIndex
                  ? "bg-[#1e4d5c] text-white"
                  : "border border-gray-200 text-gray-600 hover:bg-gray-50"
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setPageIndex((p) => Math.min(totalPages, p + 1))}
            disabled={pageIndex === totalPages}
            className="p-1.5 rounded border border-gray-200 text-gray-500 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}

export default InvoicesList;
