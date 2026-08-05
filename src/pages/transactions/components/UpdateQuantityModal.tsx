import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

type Props = {
  open: boolean;
  itemName: string;
  initialQuantity: number;
  isLoading?: boolean;
  onConfirm: (qty: number) => void;
  onClose: () => void;
};

export function UpdateQuantityModal({
  open,
  itemName,
  initialQuantity,
  isLoading,
  onConfirm,
  onClose,
}: Props) {
  const [qty, setQty] = useState(initialQuantity);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg mx-4 p-6 space-y-5">
        <h2 className="text-lg font-semibold text-gray-900">Add Items</h2>

        <Input value={itemName} readOnly className="bg-gray-50 text-gray-700" />

        <div className="space-y-1">
          <label className="text-sm text-gray-500">Quantity</label>
          <Input
            type="number"
            min={1}
            value={qty}
            onChange={(e) => setQty(Number(e.target.value))}
            className="text-gray-900"
          />
        </div>

        <Button
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8"
          disabled={isLoading}
          onClick={() => onConfirm(qty)}
        >
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
          UPDATE ITEM
        </Button>
        <Button variant="outline" onClick={onClose} disabled={isLoading}>
          Cancel
        </Button>
      </div>
    </div>
  );
}
