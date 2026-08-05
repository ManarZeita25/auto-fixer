// export function  {
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useInventory } from "../hooks/useInventory";

export function InventoryPricing() {
  const navigate = useNavigate();
  const {
    data,
    loading,
    pageIndex,
    totalPages,
    searchKey,
    handleSearch,
    handlePageChange,
    stockStatus,
    handleStockStatusChange,
  } = useInventory();

  return (
    <div className="p-2 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Inventory Pricing</h1>

        <div className="flex items-center gap-2 mx-4 flex-1 max-w-xl">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search here"
              value={searchKey}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-9"
            />
          </div>

          <Select value={stockStatus} onValueChange={handleStockStatusChange}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="in_stock">In Stock</SelectItem>
              <SelectItem value="out_of_stock">Out of Stock</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-10 text-gray-400">Loading...</div>
      ) : (
        <div className="overflow-hidden rounded-lg border w-full">
          <Table className="min-w-250">
            <TableHeader className="bg-gray-200">
              <TableRow>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-12">
                  #
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-24">
                  Code
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-16">
                  Image
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-32">
                  Serial Number
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-16">
                  Stock
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-28">
                  Barcode
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-28">
                  Category
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-32">
                  Item Name
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-36">
                  Measurement Name
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-28">
                  QTY Details
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold w-24">
                  Sell Price
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center w-20">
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
                      onClick={() =>
                        navigate(`/inventory-pricing/${Inventory.id}`)
                      }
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

      <div className="flex items-center justify-end pt-2 gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={pageIndex <= 1}
          onClick={() => handlePageChange(pageIndex - 1)}
        >
          &lt;
        </Button>
        <span className="px-3 py-1 rounded bg-slate-800 text-white text-sm">
          {pageIndex}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={pageIndex >= totalPages}
          onClick={() => handlePageChange(pageIndex + 1)}
        >
          &gt;
        </Button>
      </div>
    </div>
  );
}
