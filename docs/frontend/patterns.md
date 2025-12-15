# UI Patterns: Loading, Error, and Empty States

## Loading States

Always show loading indicators when fetching data.

### Basic Loading Pattern

```typescript
import { Flex, Spinner, Text } from '@giftcard/ui'

const { data, isLoading } = useMerchants()

if (isLoading) {
  return (
    <Flex justify="center" align="center" style={{ minHeight: '300px' }}>
      <Flex direction="column" gap="3" align="center">
        <Spinner size="3" />
        <Text size="3" color="gray">Loading data...</Text>
      </Flex>
    </Flex>
  )
}
```

### Skeleton Loading

For better UX, use skeleton loaders for content that's loading:

```typescript
import { Box, Skeleton } from '@giftcard/ui'

if (isLoading) {
  return (
    <Grid columns="3" gap="4">
      {[1, 2, 3].map((i) => (
        <Card key={i}>
          <Skeleton height="140px" />
          <Box p="4">
            <Skeleton height="20px" mb="2" />
            <Skeleton height="16px" width="60%" />
          </Box>
        </Card>
      ))}
    </Grid>
  )
}
```

## Error States

Provide clear error messages with retry options.

### Basic Error Pattern

```typescript
import { AlertDialog, Button, Flex, Text } from '@giftcard/ui'

const { data, error, refetch } = useMerchants()

if (error) {
  return (
    <Flex direction="column" gap="4" align="center" py="8">
      <Text size="4" color="red">Failed to load data</Text>
      <Text size="2" color="gray" mb="4">
        {error.message || 'An unexpected error occurred'}
      </Text>
      <Button variant="solid" onClick={() => refetch()}>
        Try Again
      </Button>
    </Flex>
  )
}
```

### Error Dialog Pattern

For critical errors, use a dialog:

```typescript
import { AlertDialog } from '@giftcard/ui'

if (error) {
  return (
    <AlertDialog.Root open={true}>
      <AlertDialog.Content>
        <AlertDialog.Title>Error</AlertDialog.Title>
        <AlertDialog.Description>
          Failed to load data. Please try again.
        </AlertDialog.Description>
        <Flex gap="3" justify="end" mt="4">
          <AlertDialog.Cancel asChild>
            <Button variant="soft">Close</Button>
          </AlertDialog.Cancel>
          <AlertDialog.Action asChild>
            <Button variant="solid" onClick={() => refetch()}>
              Retry
            </Button>
          </AlertDialog.Action>
        </Flex>
      </AlertDialog.Content>
    </AlertDialog.Root>
  )
}
```

## Empty States

Provide helpful empty states when no data is available.

### Basic Empty Pattern

```typescript
import { Box, Button, Heading, Text } from '@giftcard/ui'

if (data?.length === 0) {
  return (
    <Box p="8" textAlign="center">
      <Heading size="4" mb="2">No Results</Heading>
      <Text color="gray" mb="4">
        No merchants found in this category.
      </Text>
      <Button onClick={() => refetch()}>Refresh</Button>
    </Box>
  )
}
```

### Empty State with Action

```typescript
if (data?.length === 0) {
  return (
    <Box p="12" textAlign="center">
      <Text size="6" mb="2">📭</Text>
      <Heading size="4" mb="2">No Merchants Found</Heading>
      <Text color="gray" mb="6">
        Try adjusting your filters or check back later.
      </Text>
      <Flex gap="3" justify="center">
        <Button variant="soft" onClick={() => router.push('/')}>
          Browse All
        </Button>
        <Button variant="solid" onClick={() => refetch()}>
          Refresh
        </Button>
      </Flex>
    </Box>
  )
}
```

## Combined Pattern

Handle all states in a single component:

```typescript
export function MerchantGrid() {
  const { data: merchants, isLoading, error, refetch } = useMerchants()

  // Loading state
  if (isLoading) {
    return <LoadingSkeleton />
  }

  // Error state
  if (error) {
    return <ErrorState error={error} onRetry={refetch} />
  }

  // Empty state
  if (merchants?.length === 0) {
    return <EmptyState onRefresh={refetch} />
  }

  // Success state
  return (
    <Grid columns="3" gap="4">
      {merchants.map((merchant) => (
        <MerchantCard key={merchant.id} merchant={merchant} />
      ))}
    </Grid>
  )
}
```

## Best Practices

1. **Always handle loading** - Never leave users wondering
2. **Provide retry options** - Make errors recoverable
3. **Use helpful empty states** - Guide users on next steps
4. **Keep patterns consistent** - Use the same patterns across the app

---

**Next**: [Component Examples](./examples.md)

