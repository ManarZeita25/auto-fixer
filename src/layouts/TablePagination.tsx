import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationPrevious,
  PaginationNext,
} from "@/components/ui/pagination";

interface TablePaginationProps {
  pageIndex: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function TablePagination({
  pageIndex,
  totalPages,
  onPageChange,
}: TablePaginationProps) {
  return (
    <div className="flex flex-col items-center gap-2 pt-2">
      <span className="text-sm text-muted-foreground">
        Page {pageIndex} of {totalPages}
      </span>

      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              onClick={() => onPageChange(pageIndex - 1)}
              className={pageIndex <= 1 ? "pointer-events-none opacity-50" : ""}
            />
          </PaginationItem>

          <PaginationItem>
            <PaginationNext
              onClick={() => onPageChange(pageIndex + 1)}
              className={
                pageIndex >= totalPages ? "pointer-events-none opacity-50" : ""
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
