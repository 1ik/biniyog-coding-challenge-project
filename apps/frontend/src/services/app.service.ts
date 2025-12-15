import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api-client'

// Query Keys
export const appKeys = {
  all: ['app'] as const,
  health: () => [...appKeys.all, 'health'] as const,
}

// Types
export interface HealthResponse {
  status: string
  timestamp: string
}

// Query Hooks
export const useHealth = () => {
  return useQuery({
    queryKey: appKeys.health(),
    queryFn: async () => {
      const response = await api.get<HealthResponse>('/health')
      return response.data
    },
    refetchInterval: 30000, // Refetch every 30 seconds
  })
}

