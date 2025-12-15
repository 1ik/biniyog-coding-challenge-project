# API Client with TanStack Query

## Setup Query Provider

Wrap your application with the Query Provider to enable TanStack Query functionality.

```typescript
// apps/customer-app/src/providers/query-provider.tsx
'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ReactQueryDevtools } from '@tanstack/react-query-devtools'
import { useState } from 'react'

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            refetchOnWindowFocus: false,
            retry: 1,
            staleTime: 5 * 60 * 1000, // 5 minutes
            cacheTime: 10 * 60 * 1000, // 10 minutes
          },
          mutations: {
            retry: 0,
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  )
}
```

## API Service Layer

### Query Keys Pattern

Use a hierarchical query key structure for better cache management:

```typescript
// apps/customer-app/src/services/merchant.service.ts
import { useQuery, useMutation } from '@tanstack/react-query'
import { api } from '../lib/api-client'

export interface Merchant {
  id: number
  name: string
  businessType: string
  // ... other fields
}

// Query Keys - Hierarchical structure
export const merchantKeys = {
  all: ['merchants'] as const,
  lists: () => [...merchantKeys.all, 'list'] as const,
  list: (filters?: string[]) => [...merchantKeys.lists(), { filters }] as const,
  details: () => [...merchantKeys.all, 'detail'] as const,
  detail: (id: number) => [...merchantKeys.details(), id] as const,
  amounts: (merchantId: number) => [...merchantKeys.detail(merchantId), 'amounts'] as const,
}
```

### Query Hooks

Create reusable query hooks for data fetching:

```typescript
// List query
export const useMerchants = () => {
  return useQuery({
    queryKey: merchantKeys.list(),
    queryFn: async () => {
      const response = await api.get('/merchants')
      return response.data
    },
  })
}

// Detail query
export const useMerchant = (id: number) => {
  return useQuery({
    queryKey: merchantKeys.detail(id),
    queryFn: async () => {
      const response = await api.get(`/merchants/${id}`)
      return response.data
    },
    enabled: !!id, // Only fetch if id exists
  })
}

// Nested resource query
export const useMerchantAmounts = (merchantId: number) => {
  return useQuery({
    queryKey: merchantKeys.amounts(merchantId),
    queryFn: async () => {
      const response = await api.get(`/merchants/${merchantId}/amounts`)
      return response.data
    },
    enabled: !!merchantId,
  })
}
```

### Mutation Hooks

Create mutation hooks for data modifications:

```typescript
export const useCreateMerchant = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: CreateMerchantDto) => {
      const response = await api.post('/merchants', data)
      return response.data
    },
    onSuccess: () => {
      // Invalidate and refetch
      queryClient.invalidateQueries({ queryKey: merchantKeys.list() })
    },
  })
}
```

## Best Practices

1. **Always use query keys** - Enables cache invalidation and refetching
2. **Use `enabled` option** - Prevent unnecessary API calls
3. **Invalidate related queries** - Keep cache in sync after mutations
4. **Handle loading and error states** - See [UI Patterns](./patterns.md)

---

**Next**: [Radix UI Components](./components.md)

