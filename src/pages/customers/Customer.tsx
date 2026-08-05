import { PageHeader } from "@/layouts/PageHeader";
import { usePermissions } from "@/permissions/hooks/usePermissions";
import { useNavigate } from "react-router-dom";
import { useCustomers } from "./hooks/useCustomers";
import { TablePagination } from "@/layouts/TablePagination";
import { DataTable } from "@/layouts/DataTable";
export function Customer() {
  const navigate = useNavigate();
  const { hasAction } = usePermissions();
  const columns = [
    { key: "id", label: "#" },
    { key: "code", label: "Code" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "areaName", label: "Area" },
  ];
  const {
    data,
    loading,
    pageIndex,
    searchKey,
    handleSearch,
    handlePageChange,
    totalPages,
    totalCount,
  } = useCustomers();
  return (
    <div className="p-2 space-y-4">
      {/* Header */}
      <PageHeader
        title="Customer List"
        searchKey={searchKey}
        onSearch={handleSearch}
        buttonLabel="New Customer"
        onButtonClick={() => navigate("/customers/add")}
        showButton={hasAction("wh_customers", "create")}
      />
      <h1>{totalCount} Customers</h1>
      {/* Table */}
      <DataTable data={data} columns={columns} loading={loading} />

      <TablePagination
        pageIndex={pageIndex}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
