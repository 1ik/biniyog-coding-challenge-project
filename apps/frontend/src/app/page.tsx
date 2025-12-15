'use client'

import { Box, Heading, Text, Flex, Button } from '@radix-ui/themes'
import { useDseShares } from '@/services/dse.service'
import { DseSharesTable } from '@/components/dse-shares-table'

export default function HomePage() {
  const {
    data,
    isLoading,
    error,
    refetch,
  } = useDseShares({ limit: 100 })

  const shares = data?.data ?? []

  return (
    <Box className="container mx-auto px-4 py-8 space-y-6">
      <Flex justify="between" align="center" className="mb-2 gap-4">
        <Box>
          <Heading size="6">Dhaka Stock Exchange – Latest Share Prices</Heading>
          <Flex gap={2} align="center" className="mt-2 flex-wrap">
            <Text size="2" color="gray">
              Market status:
            </Text>
            <Text
              size="2"
              weight="medium"
              className={
                data?.marketStatus === 'Open'
                  ? 'text-green-600'
                  : 'text-red-600'
              }
            >
              {data?.marketStatus ?? 'Unknown'}
            </Text>
            {data?.asOf && (
              <Text size="2" color="gray" className="ml-2">
                As of:{' '}
                {new Date(data.asOf).toLocaleString(undefined, {
                  dateStyle: 'medium',
                  timeStyle: 'medium',
                })}
              </Text>
            )}
          </Flex>
        </Box>
        <Button
          variant="soft"
          size="2"
          onClick={() => refetch()}
          disabled={isLoading}
        >
          Refresh
        </Button>
      </Flex>

      {isLoading && (
        <Flex
          justify="center"
          align="center"
          className="min-h-[240px]"
          direction="column"
          gap={3}
        >
          <Text size="3" color="gray">
            Loading DSE share prices...
          </Text>
        </Flex>
      )}

      {!isLoading && error && (
        <Flex
          direction="column"
          gap={3}
          align="center"
          className="min-h-[240px]"
        >
          <Text size="4" color="red">
            Failed to load share prices
          </Text>
          <Text size="2" color="gray">
            {(error as Error).message ?? 'An unexpected error occurred.'}
          </Text>
          <Button variant="solid" size="2" onClick={() => refetch()}>
            Try again
          </Button>
        </Flex>
      )}

      {!isLoading && !error && shares.length === 0 && (
        <Box className="py-16 text-center border rounded-lg border-dashed border-gray-300 bg-white">
          <Heading size="4" className="mb-2">
            No share data available
          </Heading>
          <Text size="2" color="gray">
            Please try again later or refresh the page.
          </Text>
        </Box>
      )}

      {!isLoading && !error && shares.length > 0 && (
        <DseSharesTable shares={shares} />
      )}
    </Box>
  )
}

