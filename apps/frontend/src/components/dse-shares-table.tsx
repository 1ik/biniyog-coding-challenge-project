'use client'

import { DseShare } from '@/services/dse.service'
import { Box, Flex, Text, Heading } from '@/components/ui'

interface DseSharesTableProps {
  shares: DseShare[]
}

export function DseSharesTable({ shares }: DseSharesTableProps) {
  return (
    <Box className="w-full overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 text-sm">
        <thead className="bg-gray-50">
          <tr>
            <Th align="left">Trading Code</Th>
            <Th align="right">LTP</Th>
            <Th align="right">High</Th>
            <Th align="right">Low</Th>
            <Th align="right">Close</Th>
            <Th align="right">YCP</Th>
            <Th align="right">Change</Th>
            <Th align="right">% Change</Th>
            <Th align="right">Trades</Th>
            <Th align="right">Value (mn)</Th>
            <Th align="right">Volume</Th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {shares.map((share) => (
            <tr key={share.tradingCode}>
              <Td align="left">
                <Text as="span" size="2" weight="medium">
                  {share.tradingCode}
                </Text>
              </Td>
              <NumericTd value={share.ltp} />
              <NumericTd value={share.high} />
              <NumericTd value={share.low} />
              <NumericTd value={share.close} />
              <NumericTd value={share.ycp} />
              <NumericTd value={share.change} sign />
              <NumericTd
                value={
                  share.changePercent !== null
                    ? Number(share.changePercent.toFixed(2))
                    : null
                }
                suffix="%"
                sign
              />
              <NumericTd value={share.tradeCount} />
              <NumericTd value={share.valueMn} decimals={3} />
              <NumericTd value={share.volume} />
            </tr>
          ))}
        </tbody>
      </table>
    </Box>
  )
}

interface ThProps {
  children: React.ReactNode
  align?: 'left' | 'right' | 'center'
}

function Th({ children, align = 'left' }: ThProps) {
  const alignClass =
    align === 'right'
      ? 'text-right'
      : align === 'center'
      ? 'text-center'
      : 'text-left'

  return (
    <th
      scope="col"
      className={`px-3 py-2 text-xs font-semibold uppercase tracking-wide text-gray-600 ${alignClass}`}
    >
      {children}
    </th>
  )
}

interface TdProps {
  children: React.ReactNode
  align?: 'left' | 'right' | 'center'
}

function Td({ children, align = 'left' }: TdProps) {
  const alignClass =
    align === 'right'
      ? 'text-right'
      : align === 'center'
      ? 'text-center'
      : 'text-left'

  return (
    <td className={`px-3 py-2 whitespace-nowrap ${alignClass}`}>{children}</td>
  )
}

interface NumericTdProps {
  value: number | null
  decimals?: number
  suffix?: string
  sign?: boolean
}

function NumericTd({
  value,
  decimals = 2,
  suffix,
  sign = false,
}: NumericTdProps) {
  const display =
    value === null || Number.isNaN(value)
      ? '--'
      : (sign && value > 0 ? '+' : '') +
        value.toLocaleString(undefined, {
          minimumFractionDigits: decimals,
          maximumFractionDigits: decimals,
        }) +
        (suffix ? ` ${suffix}` : '')

  const colorClass =
    value === null || Number.isNaN(value)
      ? 'text-gray-600'
      : value > 0
      ? 'text-green-600'
      : value < 0
      ? 'text-red-600'
      : 'text-gray-800'

  return (
    <Td align="right">
      <Text as="span" size="2" className={colorClass}>
        {display}
      </Text>
    </Td>
  )
}


