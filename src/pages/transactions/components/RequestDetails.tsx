import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Loader2, AlertCircle } from "lucide-react";
import { useRequestDetail } from "../hooks/useRequestDetail";
import { UpdateQuantityModal } from "./UpdateQuantityModal";
import { Field } from "./Field";

export function RequestDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const numericId = Number(id);
  const [modalOpen, setModalOpen] = useState(false);

  const {
    data,
    isLoading,
    error,
    canUpdateQuantity,
    canApprove,
    canDelete,
    isMutating,
    assign,
    approve,
    updateQuantity,
    deleteRequest,
    isDeleted,
  } = useRequestDetail(numericId);

  useEffect(() => {
    if (isDeleted) navigate(-1);
  }, [isDeleted, navigate]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="p-4 flex items-center gap-2 text-red-600">
        <AlertCircle className="h-5 w-5" />
        <span>{error ?? "Request not found"}</span>
      </div>
    );
  }

  const { inventory } = data;

  return (
    <>
      <UpdateQuantityModal
        open={modalOpen}
        itemName={inventory.name}
        initialQuantity={data.quantity}
        isLoading={isMutating}
        onConfirm={(qty) =>
          updateQuantity(qty, { onSuccess: () => setModalOpen(false) })
        }
        onClose={() => setModalOpen(false)}
      />

      <div className="p-6 space-y-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Transfer Request Details
        </h1>

        <div className="space-y-3">
          <div>
            <h2 className="text-base font-semibold text-gray-800">Actions</h2>
            <hr className="mt-1 border-gray-200" />
          </div>

          <div className="flex items-center justify-end gap-3">
            {!data.isAssigned && !data.isApproved && (
              <Button
                className="bg-blue-600 hover:bg-blue-700 text-white"
                disabled={isMutating}
                onClick={() => assign()}
              >
                ASSIGN
              </Button>
            )}

            <Button
              className="bg-[#1e4d5c] hover:bg-[#163d4a] text-white"
              disabled={!canUpdateQuantity || isMutating}
              onClick={() => setModalOpen(true)}
            >
              Update Quantity
            </Button>

            {!data.isApproved && (
              <>
                <Button
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold"
                  disabled={!canApprove || isMutating}
                  onClick={() => approve()}
                >
                  APPROVE
                </Button>

                <Button
                  className="bg-red-500 hover:bg-red-600 text-white font-semibold"
                  disabled={!canDelete || isMutating}
                  onClick={() => deleteRequest()}
                >
                  DELETE
                </Button>
              </>
            )}
          </div>
        </div>

        <hr className="border-gray-200" />

        <div className="space-y-4">
          {inventory.image && (
            <img
              src={inventory.image}
              alt={inventory.name}
              className="h-16 w-16 object-cover rounded border"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = "none";
              }}
            />
          )}

          <div className="grid grid-cols-2 gap-x-16 gap-y-4">
            <Field label="Item Name" value={inventory.name} />
            <Field label="Requester Name" value={data.requesterName} />
            <Field label="Main Storehouse" value={data.mainStorehouseName} />
            <Field
              label="Secondary Storehouse"
              value={data.secondaryStorehouseName}
            />
            <Field label="Barcode" value={inventory.barcode} />
            <Field label="Item Serial" value={inventory.serialNumber} />
            <Field label="Quantity" value={String(data.quantity)} />
            <Field label="Is Assigned" value={data.isAssigned ? "Yes" : "No"} />
            <Field label="Is Approved" value={data.isApproved ? "Yes" : "No"} />
            <Field
              label="Assigned Name"
              value={data.assignedName ?? "Not Assigned"}
            />
            <Field
              label="Assign Date"
              value={data.assignDate?.split("T")[0] ?? "N/A"}
            />
            <Field
              label="Approval Date"
              value={data.approvalDate?.split("T")[0] ?? "N/A"}
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default RequestDetail;
