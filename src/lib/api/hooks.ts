'use client';

import { useState, useEffect, useCallback } from 'react';
import { api } from './client';

interface UseQueryResult<T> {
  data: T | null;
  error: Error | null;
  isLoading: boolean;
  refetch: () => void;
}

/**
 * Simple data fetching hook (lightweight alternative to React Query)
 */
function useQuery<T>(
  fetcher: () => Promise<T>,
  deps: unknown[] = []
): UseQueryResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<Error | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetch = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetcher();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Unknown error'));
    } finally {
      setIsLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, error, isLoading, refetch: fetch };
}

// Concrete hooks for each resource
export function useProducts() {
  return useQuery(() => api.products.list(), []);
}

export function useCampaigns() {
  return useQuery(() => api.campaigns.list(), []);
}

export function useConversations() {
  return useQuery(() => api.conversations.list(), []);
}

export function useCreatorMatches(params?: Record<string, string>) {
  return useQuery(
    () => api.creators.matches(params),
    [JSON.stringify(params)]
  );
}
