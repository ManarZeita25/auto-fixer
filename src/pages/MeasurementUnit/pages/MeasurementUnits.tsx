import { PageHeader } from "@/layouts/PageHeader";
import { usePermissions } from "@/permissions/hooks/usePermissions";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Loader2 } from "lucide-react";
import { useMeasurementUnits } from "../hooks/useMeasurementUnit";
import { AddMeasurementUnitModal } from "./AddMeasurementUnitModal";
import { useState } from "react";
import { TablePagination } from "@/layouts/TablePagination";

export function MeasurementUnits() {
  const { hasAction } = usePermissions();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const {
    data,
    totalPages,
    loading,
    pageIndex,
    searchKey,
    handleSearch,
    handlePageChange,
  } = useMeasurementUnits();

  return (
    <div className="p-2 space-y-4">
      <AddMeasurementUnitModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <PageHeader
        title="Measurement Units"
        searchKey={searchKey}
        onSearch={handleSearch}
        buttonLabel="New Measurement Unit"
        onButtonClick={() => setIsModalOpen(true)}
        showButton={hasAction("wh_measurement_units", "create")}
      />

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
              {data.map((measurementUnit) => (
                <TableRow
                  key={measurementUnit.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="text-gray-500 text-center">
                    {measurementUnit.id}
                  </TableCell>
                  <TableCell className="text-gray-600 text-center">
                    {measurementUnit.code}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {measurementUnit.nameAr}
                  </TableCell>
                  <TableCell className="text-center">
                    {measurementUnit.nameEn}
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
