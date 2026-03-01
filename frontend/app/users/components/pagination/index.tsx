type PaginationProps = {
  currentPage: number;
  totalPages: number;
  previousLabel: string;
  nextLabel: string;
  pageLabel: string;
  onPageChange: (page: number) => void;
};

export default function Pagination({
  currentPage,
  totalPages,
  previousLabel,
  nextLabel,
  pageLabel,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-3">
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="rounded-md border border-black/15 px-3 py-1 text-sm font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
      >
        {previousLabel}
      </button>

      <span className="text-sm font-semibold text-black">{pageLabel}</span>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="rounded-md border border-black/15 px-3 py-1 text-sm font-semibold text-black disabled:cursor-not-allowed disabled:opacity-40"
      >
        {nextLabel}
      </button>
    </div>
  );
}
