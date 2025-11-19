import { useMutation, type UseMutationOptions } from '@tanstack/react-query'
import { apiClient } from '@infrastructure/api/client'
import type { ApiResponse } from '@shared/types'

/**
 * Reusable hook for API mutations with React Query
 */
export function useApiMutation<TData = unknown, TVariables = unknown>(
  endpoint: string,
  method: 'post' | 'put' | 'patch' | 'delete' = 'post',
  options?: Omit<UseMutationOptions<ApiResponse<TData>, Error, TVariables>, 'mutationFn'>,
) {
  return useMutation({
    mutationFn: async (variables: TVariables) => {
      switch (method) {
        case 'post':
          return apiClient.post<TData>(endpoint, variables)
        case 'put':
          return apiClient.put<TData>(endpoint, variables)
        case 'patch':
          return apiClient.patch<TData>(endpoint, variables)
        case 'delete':
          return apiClient.delete<TData>(endpoint)
        default:
          throw new Error(`Unsupported method: ${method}`)
      }
    },
    ...options,
  })
}

