import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
}) {
  if (totalPages <= 1) return null;

  const pages = [];
  const maxVisible = 5;
  let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let end = Math.min(totalPages, start + maxVisible - 1);
  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1);
  }

  for (let i = start; i <= end; i++) pages.push(i);

  return (
    <nav
      className={cn('flex items-center justify-center gap-1.5', className)}
      aria-label="Pagination"
    >
      <button
        type="button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
        className="h-10 w-10 rounded-md flex items-center justify-center border border-border text-text-secondary hover:bg-surface-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        aria-label="Previous page"
      >
        <ChevronLeft className="h-4 w-4" />
      </button>

      <div className="hidden sm:flex items-center gap-1.5">
        {start > 1 && (
          <>
            <PageButton page={1} current={currentPage} onClick={onPageChange} />
            {start > 2 && (
              <span className="px-1 text-text-muted">…</span>
            )}
          </>
        )}
        {pages.map((page) => (
          <PageButton
            key={page}
            page={page}
            current={currentPage}
            onClick={onPageChange}
          />
        ))}
        {end < totalPages && (
          <>
            {end < totalPages - 1 && (
              <span className="px-1 text-text-muted">…</span>
            )}
            <PageButton
              page={totalPages}
              current={currentPage}
              onClick={onPageChange}
            />
          </>
        )}
      </div>

      <span className="sm:hidden text-sm text-text-secondary px-2">
        {currentPage} / {totalPages}
      </span>

      <button
        type="button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
        className="h-10 w-10 rounded-md flex items-center justify-center border border-border text-text-secondary hover:bg-surface-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
        aria-label="Next page"
      >
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}

function PageButton({ page, current, onClick }) {
  const active = page === current;
  return (
    <button
      type="button"
      onClick={() => onClick(page)}
      aria-current={active ? 'page' : undefined}
      className={cn(
        'h-10 min-w-10 px-2 rounded-md text-sm font-medium transition-colors',
        active
          ? 'bg-brand-600 text-white dark:bg-brand-500'
          : 'border border-border text-text-secondary hover:bg-surface-muted'
      )}
    >
      {page}
    </button>
  );
}