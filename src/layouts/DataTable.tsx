import { Loader2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type Column<T> = {
  key: keyof T | string;
  label: string;
  render?: (row: T) => React.ReactNode;
};

type Props<T> = {
  data: T[];
  columns: Column<T>[];
  loading: boolean;
};

export function DataTable<T extends { id: number | string }>({
  data,
  columns,
  loading,
}: Props<T>) {
  if (loading) {
    return (
      <div className="flex items-center justify-center py-10 gap-2 text-orange-500">
        <Loader2 className="animate-spin h-5 w-5" />
        <span className="text-sm font-medium">Loading...</span>
      </div>
    );
  }

  if (data.length === 0) {
    return <div className="text-center py-10 text-gray-400">No data found</div>;
  }

  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader className="bg-gray-200">
          <TableRow>
            {columns.map((col) => (
              <TableHead
                key={String(col.key)}
                className="text-gray-600 uppercase text-xs font-semibold text-center"
              >
                {col.label}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {data.map((row) => (
            <TableRow
              key={row.id}
              className="hover:bg-gray-50 transition-colors"
            >
              {columns.map((col) => (
                <TableCell key={String(col.key)} className="text-center">
                  {col.render
                    ? col.render(row)
                    : String(
                        (row as Record<string, unknown>)[col.key as string] ??
                          "-",
                      )}{" "}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
