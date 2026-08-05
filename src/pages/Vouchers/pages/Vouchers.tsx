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
import { TablePagination } from "@/layouts/TablePagination";
import { Loader2 } from "lucide-react";
import { useVouchers } from "../hooks/useVouchers";

export function Vouchers() {
  const navigate = useNavigate();
  const { hasAction } = usePermissions();

  const { data, loading, pageIndex, totalPages, handlePageChange } =
    useVouchers();

  return (
    <div className="p-2 space-y-4">
      {/* Header */}
      <PageHeader
        title="Voucher List"
        buttonLabel="Add Vouchers"
        onButtonClick={() => navigate("/vouchers/add")}
        showButton={hasAction("wh_vouchers", "create")}
      />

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
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Redemption Code
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Value
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Discount Type
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Deserving Users Type
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Start Date
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  End Date
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((voucher) => (
                <TableRow
                  key={voucher.redemptionCode}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="text-gray-500 text-center">
                    {voucher.redemptionCode}
                  </TableCell>
                  <TableCell className="text-gray-600 text-center">
                    {voucher.discountValue}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {voucher.discountType === 0 ? "Percentage" : "Fixed Amount"}
                  </TableCell>
                  <TableCell className="text-center">
                    {voucher.deservingUsersType === 1
                      ? "All Users"
                      : voucher.deservingUsersType === 2
                        ? "New Users"
                        : "Specific Users"}
                  </TableCell>
                  <TableCell className="text-center">
                    {voucher.startDate}
                  </TableCell>
                  <TableCell className="text-center">
                    {voucher.endDate}
                  </TableCell>
                </TableRow>
              ))}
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
