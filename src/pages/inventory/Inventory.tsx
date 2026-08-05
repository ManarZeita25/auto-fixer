import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/layouts/PageHeader";
import { useInventory } from "./hooks/useInventory";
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

export function Inventory() {
  const { hasAction } = usePermissions();
  const navigate = useNavigate();
  const {
    data,
    loading,
    pageIndex,
    totalPages,
    searchKey,
    handleSearch,
    handlePageChange,
  } = useInventory();

  return (
    <div className="p-2 space-y-4">
      <PageHeader
        title="Inventory Management"
        searchKey={searchKey}
        onSearch={handleSearch}
        buttonLabel="Add inventory item"
        onButtonClick={() => navigate("/inventory/add")}
        showButton={hasAction("wh_inventory", "create")}
      />

      {loading ? (
        <div className="text-center py-10 text-gray-400">Loading...</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border w-full">
          <Table>
            <TableHeader className="bg-gray-200">
              <TableRow>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  #
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Code
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Image
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Serial Number
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Stock
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Barcode
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Category
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Item Name
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Measurement Name
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  QTY Details
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold">
                  Sell Price
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((Inventory) => (
                <TableRow key={Inventory.id}>
                  <TableCell className="text-gray-500">
                    {Inventory.id}
                  </TableCell>
                  <TableCell>{Inventory.code}</TableCell>
                  <TableCell>
                    {Inventory.image ? (
                      <img
                        src={Inventory.image}
                        alt={Inventory.name}
                        className="h-8 w-8 object-cover rounded"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    ) : (
                      <span className="text-gray-400">img</span>
                    )}
                  </TableCell>
                  <TableCell className="text-gray-500">
                    {Inventory.serialNumber}
                  </TableCell>
                  <TableCell>{Inventory.stock}</TableCell>
                  <TableCell className="text-gray-500">
                    {Inventory.barcode}
                  </TableCell>
                  <TableCell className="text-gray-500">
                    {Inventory.categoryNameEn ?? "-"}
                  </TableCell>
                  <TableCell className="font-medium">
                    {Inventory.name}
                  </TableCell>
                  <TableCell className="text-gray-500">
                    {Inventory.quantityEn ?? "-"}
                  </TableCell>
                  <TableCell className="text-gray-500">-</TableCell>
                  <TableCell>{Inventory.discountedPrice.toFixed(2)}</TableCell>
                  <TableCell className="text-center">
                    <Button
                      variant="link"
                      className="text-blue-600"
                      onClick={() => navigate(`/inventory/${Inventory.id}`)}
                    >
                      View
                    </Button>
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
        onPageChange={handlePageChange}
      />
    </div>
  );
}
