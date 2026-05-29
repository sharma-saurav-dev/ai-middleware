import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = React.memo(({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  const range = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex gap-2 flex-wrap items-center mt-4">
      {range.map((page) => (
        <button
          type="button"
          key={page}
          className={`px-3 py-1 rounded border ${page === currentPage ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'}`}
          onClick={() => onPageChange(page)}
          disabled={page === currentPage}
        >
          {page}
        </button>
      ))}
    </div>
  );
});

export default Pagination;
