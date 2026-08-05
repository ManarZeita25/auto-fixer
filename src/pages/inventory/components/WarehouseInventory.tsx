import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PageHeader } from "@/layouts/PageHeader";
import { TablePagination } from "@/layouts/TablePagination";
import { Loader2 } from "lucide-react";
import { useWarehouses } from "../hooks/useWarehouses";
import { usePermissions } from "@/permissions/hooks/usePermissions";
export function WarehouseInventory() {
  const { hasAction } = usePermissions();
  const {
    data,
    isLoading,
    error,
    pageIndex,
    totalPages,
    handleSearch,

    searchKey,
    setPageIndex,
  } = useWarehouses();

  const startIndex = (pageIndex - 1) * 10;

  return (
    <div className="p-2 space-y-4">
      <PageHeader
        title="Warehouse Inventory"
        searchKey={searchKey}
        onSearch={handleSearch}
        showButton={hasAction("wh_inbound", "create")}
      />

      {isLoading ? (
        <div className="flex items-center justify-center py-10 gap-2 text-orange-500">
          <Loader2 className="animate-spin h-5 w-5" />
          <span className="text-sm font-medium">Loading...</span>
        </div>
      ) : error ? (
        <div className="text-center py-10 text-gray-400">{error}</div>
      ) : data.length === 0 ? (
        <div className="text-center py-10 text-gray-400">No data found</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader className="bg-gray-200">
              <TableRow>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  #
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  ID
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Name
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Address
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Available Quantities
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Number Of Sections
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Total Shelves
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item, index) => (
                <TableRow
                  key={item.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="text-gray-500 text-center">
                    {startIndex + index + 1}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {item.id}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {item.name}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {item.address}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {item.availableQuantities.toLocaleString()}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {item.numberOfSections}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {item.totalShelves}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <TablePagination
        pageIndex={pageIndex}
        totalPages={totalPages}
        onPageChange={setPageIndex}
      />
    </div>
  );
}
