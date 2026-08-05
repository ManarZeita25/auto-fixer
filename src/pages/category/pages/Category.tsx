import { useCategories } from "../hooks/useCategories";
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
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";
import { Loader2 } from "lucide-react";

export function Category() {
  const navigate = useNavigate();
  const { hasAction } = usePermissions();

  const {
    data,
    loading,
    pageIndex,
    searchKey,
    hasNextPage,
    handleSearch,
    handlePageChange,
  } = useCategories();

  return (
    <div className="p-2 space-y-4">
      {/* Header */}
      <PageHeader
        title="Category List"
        searchKey={searchKey}
        onSearch={handleSearch}
        buttonLabel="New Category"
        onButtonClick={() => navigate("/category/add")}
        showButton={hasAction("wh_inbound", "create")}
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
                  #
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Code
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Name in Arabic
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Name in English
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((category) => (
                <TableRow
                  key={category.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="text-gray-500 text-center">
                    {category.id}
                  </TableCell>
                  <TableCell className="text-gray-600 text-center">
                    {category.code}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {category.nameAr}
                  </TableCell>
                  <TableCell className="text-center">
                    {category.nameEn}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {/* Pagination */}
      <div className="flex flex-col items-center gap-2 pt-2">
        <span className="text-sm text-muted-foreground">Page {pageIndex}</span>

        <Pagination>
          <PaginationContent>
            <PaginationItem>
              <PaginationPrevious
                onClick={() => handlePageChange(pageIndex - 1)}
                className={
                  pageIndex <= 1 ? "pointer-events-none opacity-50" : ""
                }
              />
            </PaginationItem>

            <PaginationItem>
              <PaginationNext
                onClick={() => handlePageChange(pageIndex + 1)}
                className={!hasNextPage ? "pointer-events-none opacity-50" : ""}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </div>
    </div>
  );
}
