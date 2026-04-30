import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../../lib/utils';

interface PaginationProps {
  page: number;
  totalPages: number;
  total: number;
  limit: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({ page, totalPages, total, limit, onPageChange }: PaginationProps) => {
  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    if (totalPages <= 5) return i + 1;
    if (page <= 3) return i + 1;
    if (page >= totalPages - 2) return totalPages - 4 + i;
    return page - 2 + i;
  });

  return (
    <div className="flex items-center justify-between px-2 py-3">
      <p className="text-sm text-[var(--on-surface-variant)]">
        Showing <span className="font-semibold text-[var(--on-surface)]">{start}–{end}</span> of{' '}
        <span className="font-semibold text-[var(--on-surface)]">{total}</span> results
      </p>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          className={cn(
            'w-9 h-9 rounded-xl flex items-center justify-center transition-all',
            page === 1
              ? 'opacity-30 cursor-not-allowed text-[var(--on-surface-variant)]'
              : 'hover:bg-[var(--surface-low)] text-[var(--on-surface)]'
          )}
        >
          <ChevronLeft size={16} />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={cn(
              'w-9 h-9 rounded-xl text-sm font-semibold transition-all',
              p === page
                ? 'bg-[var(--primary)] text-white shadow-md'
                : 'hover:bg-[var(--surface-low)] text-[var(--on-surface-variant)]'
            )}
            style={{ fontFamily: 'Manrope, sans-serif' }}
          >
            {p}
          </button>
        ))}

        <button
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          className={cn(
            'w-9 h-9 rounded-xl flex items-center justify-center transition-all',
            page === totalPages
              ? 'opacity-30 cursor-not-allowed text-[var(--on-surface-variant)]'
              : 'hover:bg-[var(--surface-low)] text-[var(--on-surface)]'
          )}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;
