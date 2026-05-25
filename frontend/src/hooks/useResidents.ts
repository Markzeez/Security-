import { useState, useEffect, useCallback } from 'react';
import { residentsApi, type Resident, type Pagination } from '../api';

interface UseResidentsParams {
  page?: number;
  search?: string;
  status?: string;
  cda?: string;
  paidOnly?: boolean;
  autoFetch?: boolean;
}

interface UseResidentsReturn {
  residents: Resident[];
  pagination: Pagination | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

export const useResidents = ({
  page = 1,
  search = '',
  status = '',
  cda = '',
  paidOnly = false,
  autoFetch = true,
}: UseResidentsParams = {}): UseResidentsReturn => {
  const [residents, setResidents] = useState<Resident[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = paidOnly
        ? await residentsApi.getPaid(page, 10, search)
        : await residentsApi.getAll({ page, limit: 10, search, status, cda });

      setResidents(response.data.data);
      setPagination(response.data.pagination || null);
    } catch (err) {
      setError('Failed to load residents');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [page, search, status, cda, paidOnly]);

  useEffect(() => {
    let isMounted = true;
    if (autoFetch) {
      const timer = setTimeout(() => {
        fetch().then(() => {
          if (!isMounted) return;
        });
      }, 0);
      return () => {
        isMounted = false;
        clearTimeout(timer);
      };
    }
  }, [fetch, autoFetch]);

  return { residents, pagination, isLoading, error, refetch: fetch };
};
