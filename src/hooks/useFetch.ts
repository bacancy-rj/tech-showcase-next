import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for data fetching
 * Demonstrates: async operations, error handling, loading states, cleanup
 * 
 * Note: In production, prefer TanStack Query or SWR for advanced features like caching
 * 
 * @param url - The URL to fetch from
 * @param options - Fetch options
 * @returns { data, loading, error, refetch }
 * 
 * @example
 * const { data, loading, error, refetch } = useFetch<User[]>('/api/users');
 */
interface UseFetchResult<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useFetch<T>(url: string, options?: globalThis.RequestInit): UseFetchResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const json = await response.json();
      setData(json);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An error occurred'));
    } finally {
      setLoading(false);
    }
  }, [url, options]);

  useEffect(() => {
    // Abort controller for cleanup
    const abortController = new AbortController();
    
    fetchData();

    // Cleanup function
    return () => {
      abortController.abort();
    };
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}
