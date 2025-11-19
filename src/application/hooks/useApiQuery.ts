import { useQuery, type UseQueryOptions } from '@tanstack/react-query'
import { apiClient } from '@infrastructure/api/client'
import type { ApiResponse } from '@shared/types'

/**
 * Reusable hook for API queries with React Query
 */
export function useApiQuery<T = unknown>(
  key: string[],
  endpoint: string,
  options?: Omit<UseQueryOptions<ApiResponse<T>>, 'queryKey' | 'queryFn'>,
) {
  return useQuery({
    queryKey: key,
    queryFn: () => apiClient.get<T>(endpoint),
    ...options,
  })
}

