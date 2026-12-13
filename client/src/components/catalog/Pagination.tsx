import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PaginatedMeta } from '../../types/dataset';

interface PaginationProps {
  meta: PaginatedMeta;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ meta, onPageChange }) => {
  if (meta.totalPages <= 1) return null;

  const visiblePages = Array.from(new Set([1, meta.page - 1, meta.page, meta.page + 1, meta.totalPages]))
    .filter((page) => page >= 1 && page <= meta.totalPages)
    .sort((a, b) => a - b);

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 py-4 border-t border-slate-200 text-xs text-slate-600">
      <div className="text-center sm:text-left">
        Menampilkan halaman <strong className="text-slate-900">{meta.page}</strong> dari{' '}
        <strong className="text-slate-900">{meta.totalPages}</strong> (Total {meta.total} dataset)
      </div>

      <div className="flex items-center justify-center gap-1 sm:gap-1.5">
        <button
          onClick={() => onPageChange(meta.page - 1)}
          disabled={meta.page <= 1}
          className="p-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
          aria-label="Halaman sebelumnya"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {visiblePages.map((p, index) => (
          <React.Fragment key={p}>
            {index > 0 && p - visiblePages[index - 1] > 1 && <span className="px-0.5" aria-hidden="true">…</span>}
            <button
              onClick={() => onPageChange(p)}
              aria-label={`Halaman ${p}`}
              aria-current={meta.page === p ? 'page' : undefined}
              className={`min-w-7 h-7 px-1 rounded-lg text-xs font-bold transition-colors ${
                meta.page === p
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              {p}
            </button>
          </React.Fragment>
        ))}

        <button
          onClick={() => onPageChange(meta.page + 1)}
          disabled={meta.page >= meta.totalPages}
          className="p-1.5 rounded-lg border border-slate-300 hover:bg-slate-100 disabled:opacity-40 disabled:hover:bg-transparent transition-colors"
          aria-label="Halaman selanjutnya"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
