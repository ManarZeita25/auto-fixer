import { useRequests } from "../hooks/useRequests";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/layouts/PageHeader";
import { TablePagination } from "@/layouts/TablePagination";
import { useNavigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
export function RequestList() {
  const navigate = useNavigate();
  const {
    data,
    loading,
    pageIndex,
    totalPages,
    totalCount,
    searchKey,
    handleSearch,
    handlePageChange,
  } = useRequests();

  return (
    <div className="p-1 space-y-4">
      <PageHeader
        title="Request List"
        searchKey={searchKey}
        onSearch={handleSearch}
        buttonLabel="New Request"
        onButtonClick={() => navigate("/stock-transfer-requests/add")}
        showButton={true}
      />

      <h1>{totalCount} Requests</h1>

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
                  Requester Name
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Main Storehouse
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Secondary Storehouse
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Quantity
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Is Assigned
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Is Approved
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Assigned Name
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Assign Date
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Approval Date
                </TableHead>
                <TableHead className="text-gray-600 uppercase text-xs font-semibold text-center">
                  Action
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((request) => (
                <TableRow
                  key={request.id}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <TableCell className="text-gray-500 text-center">
                    {request.id}
                  </TableCell>
                  <TableCell className="text-gray-600 text-center">
                    {request.requesterName}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {request.mainStorehouseName}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {request.secondaryStorehouseName}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {request.quantity}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {request.isAssigned ? "Yes" : "No"}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {request.isApproved ? "Yes" : "No"}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {request.assignedName || "Not Assigned"}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {request.assignDate?.split("T")[0] || "N/A"}
                  </TableCell>
                  <TableCell className="text-gray-500 text-center">
                    {request.approvalDate?.split("T")[0] || "N/A"}
                  </TableCell>
                  <TableCell className="text-center">
                    <Button
                      className="bg-green-600 border-green-600 hover:bg-transparent hover:text-green-600"
                      onClick={() =>
                        navigate(`/stock-transfer-requests/${request.id}`)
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

      <TablePagination
        pageIndex={pageIndex}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
