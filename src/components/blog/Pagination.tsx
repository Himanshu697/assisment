import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  if (totalPages <= 1) return null;

  
  const pages: number[] = [];

  const maxVisiblePages = 5;

  const safeTotalPages = Math.max(1, totalPages);

  let startPage = Math.max(
    1,
    currentPage - Math.floor(maxVisiblePages / 2)
  );

  const endPage = Math.min(
    safeTotalPages,
    startPage + maxVisiblePages - 1
  );

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return (
    <div className="flex items-center justify-center gap-1 mt-6">
      {/* Previous */}
      <Button
        variant="outline"
        size="icon"
        onClick={() =>
          onPageChange(Math.max(1, currentPage - 1))
        }
        disabled={currentPage === 1}
        className="h-8 w-8"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      {startPage > 1 && (
        <>
          <Button
            variant={currentPage === 1 ? "default" : "outline"}
            size="sm"
            onClick={() => onPageChange(1)}
            className="h-8 w-8"
          >
            1
          </Button>
          {startPage > 2 && (
            <span className="px-2 text-muted-foreground">...</span>
          )}
        </>
      )}

      {pages.map((page) => (
        <Button
          key={page}
          variant={currentPage === page ? "default" : "outline"}
          size="sm"
          onClick={() => onPageChange(page)}
          className="h-8 w-8"
          aria-label={`Page ${page}`}
        >
          {page}
        </Button>
      ))}

      {endPage < safeTotalPages && (
        <>
          {endPage < safeTotalPages - 1 && (
            <span className="px-2 text-muted-foreground">...</span>
          )}
          <Button
            variant={
              currentPage === safeTotalPages ? "default" : "outline"
            }
            size="sm"
            onClick={() => onPageChange(safeTotalPages)}
            className="h-8 w-8"
          >
            {safeTotalPages}
          </Button>
        </>
      )}

      {/* Next */}
      <Button
        variant="outline"
        size="icon"
        onClick={() =>
          onPageChange(
            Math.min(safeTotalPages, currentPage + 1)
          )
        }
        disabled={currentPage === safeTotalPages}
        className="h-8 w-8"
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default Pagination;
