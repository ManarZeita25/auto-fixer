import { useManufactureCompany } from "../hooks/useManufactureCompany";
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
export function ManufacturerCompany() {
  const navigate = useNavigate();
  const { hasAction } = usePermissions();

  const {
    data,
    loading,
    pageIndex,
    searchKey,
    totalPages,
    handlePageChange,
    handleSearch,
  } = useManufactureCompany();

  return (
    <div className="p-2 space-y-4">
      {/* Header */}
      <PageHeader
        title="Manufacturer Company List"
        searchKey={searchKey}
        onSearch={handleSearch}
        buttonLabel="New Manufacturer Company"
        onButtonClick={() => navigate("/manufacturer-company/add")}
        showButton={hasAction("wh_manufacturer_company", "create")}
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
                  image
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
              {data.map((manufacturerCompany) => (
                <TableRow
                  key={manufacturerCompany.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="text-gray-500 text-center">
                    {manufacturerCompany.id}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    <img
                      src={manufacturerCompany.logo}
                      alt="logo"
                      className="h-10 w-10 object-cover mx-auto"
                    />
                  </TableCell>
                  <TableCell className="text-gray-600 text-center">
                    {manufacturerCompany.code}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {manufacturerCompany.nameAr}
                  </TableCell>
                  <TableCell className="text-center">
                    {manufacturerCompany.nameEn}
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
