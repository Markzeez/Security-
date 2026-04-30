import { useState } from 'react';

interface UsePaginationReturn {
  page: number;
  setPage: (page: number) => void;
  nextPage: () => void;
  prevPage: () => void;
  goToPage: (page: number) => void;
  resetPage: () => void;
}

export const usePagination = (initialPage = 1): UsePaginationReturn => {
  const [page, setPage] = useState(initialPage);

  return {
    page,
    setPage,
    nextPage: () => setPage((p) => p + 1),
    prevPage: () => setPage((p) => Math.max(1, p - 1)),
    goToPage: (p: number) => setPage(p),
    resetPage: () => setPage(1),
  };
};
