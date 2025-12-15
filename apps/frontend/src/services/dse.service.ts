'use client'

import { useQuery } from '@tanstack/react-query'
import { api } from '@/lib/api-client'

export interface DseShare {
  tradingCode: string
  ltp: number
  high: number
  low: number
  close: number
  open: number | null
  ycp: number
  change: number
  changePercent: number | null
  tradeCount: number
  valueMn: number
  volume: number
  asOf: string
}

export interface DseShareResponse {
  marketStatus: 'Open' | 'Closed'
  asOf: string
  source: string
  data: DseShare[]
}

export interface DseShareQueryParams {
  limit?: number
  offset?: number
}

const dseSharesKeys = {
  all: ['dse', 'shares'] as const,
  list: (params: DseShareQueryParams) =>
    [...dseSharesKeys.all, { params }] as const,
}

export function useDseShares(params: DseShareQueryParams = { limit: 100 }) {
  return useQuery({
    queryKey: dseSharesKeys.list(params),
    queryFn: async () => {
      const response = await api.get<DseShareResponse>(
        '/v1/market/dse/shares',
        {
          params,
        }
      )

      return response.data
    },
  })
}


