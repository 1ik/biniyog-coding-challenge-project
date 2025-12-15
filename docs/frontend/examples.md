# Complete Component Examples

## Merchant Grid Component

A complete example showing data fetching, filtering, and rendering:

```typescript
// apps/customer-app/src/components/merchant-grid.tsx
'use client'

import { useMerchants } from '../services/merchant.service'
import { MerchantCard } from './merchant-card'
import { Box, Flex, Grid, Button, Text, Spinner } from '@giftcard/ui'
import { useState } from 'react'

const CATEGORIES = ['All', 'Food', 'Fashion', 'Lifestyle']

export function MerchantGrid() {
  const [activeCategory, setActiveCategory] = useState('All')
  const { data: merchants, isLoading, error, refetch } = useMerchants()

  // Loading state
  if (isLoading) {
    return (
      <Flex justify="center" py="12">
        <Spinner size="3" />
      </Flex>
    )
  }

  // Error state
  if (error) {
    return (
      <Box py="8">
        <Flex direction="column" gap="4" align="center">
          <Text size="4" color="red">Failed to load merchants</Text>
          <Button onClick={() => refetch()}>Retry</Button>
        </Flex>
      </Box>
    )
  }

  // Filter merchants by category
  const filteredMerchants = activeCategory === 'All'
    ? merchants
    : merchants?.filter((m) => m.businessType === activeCategory)

  return (
    <Box>
      {/* Category Filter */}
      <Box mb="6">
        <Text size="4" weight="bold" mb="4">Browse by Category</Text>
        <Flex gap="3" wrap="wrap">
          {CATEGORIES.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'solid' : 'soft'}
              onClick={() => setActiveCategory(category)}
              radius="full"
              size="2"
            >
              {category}
            </Button>
          ))}
        </Flex>
      </Box>

      {/* Merchant Grid */}
      {filteredMerchants?.length === 0 ? (
        <Box p="8" textAlign="center">
          <Text size="4" mb="2">No merchants found</Text>
          <Text color="gray">Try selecting a different category</Text>
        </Box>
      ) : (
        <Grid columns={{ initial: '1', xs: '2', sm: '3', md: '4' }} gap="4">
          {filteredMerchants?.map((merchant) => (
            <MerchantCard key={merchant.id} merchant={merchant} />
          ))}
        </Grid>
      )}
    </Box>
  )
}
```

## Merchant Card Component

A reusable card component following Radix UI patterns:

```typescript
// apps/customer-app/src/components/merchant-card.tsx
'use client'

import { Badge, Card, Flex, Inset, Strong, Text } from '@giftcard/ui'
import Link from 'next/link'
import { Merchant } from '../services/merchant.service'

interface MerchantCardProps {
  merchant: Merchant
}

export function MerchantCard({ merchant }: MerchantCardProps) {
  const getDefaultImage = (businessType: string) => {
    const images: Record<string, string> = {
      Food: '/images/food-default.jpg',
      Fashion: '/images/fashion-default.jpg',
      Lifestyle: '/images/lifestyle-default.jpg',
    }
    return images[businessType] || '/images/default-merchant.jpg'
  }

  return (
    <Link href={`/merchant/${merchant.id}`} style={{ textDecoration: 'none' }}>
      <Card size="2" style={{ height: '100%', cursor: 'pointer' }}>
        <Inset clip="padding-box" side="top" pb="current">
          <div
            style={{
              height: '140px',
              backgroundColor: merchant.color || '#f0f0f0',
              backgroundImage: `url(${
                merchant.image || getDefaultImage(merchant.businessType || 'Lifestyle')
              })`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </Inset>
        <Flex direction="column" gap="1" p="4">
          <Flex justify="between" align="center">
            <Text as="p" size="3">
              <Strong>{merchant.name}</Strong>
            </Text>
            <Badge color="gray" variant="soft" radius="full">
              {merchant.businessType || 'General'}
            </Badge>
          </Flex>
          <Text as="p" size="2" color="gray">
            Digital Gift Card
          </Text>
        </Flex>
      </Card>
    </Link>
  )
}
```

## Merchant Detail Page with URL State

Complete page example with URL state management:

```typescript
// apps/customer-app/src/app/merchant/[id]/page.tsx
'use client'

import { useMerchant, useMerchantAmounts } from '../../../services/merchant.service'
import { useRouter, useSearchParams } from 'next/navigation'
import {
  Box,
  Button,
  Card,
  Flex,
  Grid,
  Heading,
  Inset,
  Text,
  Spinner,
} from '@giftcard/ui'
import { useState } from 'react'

export default function MerchantPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const merchantId = Number(params.id)

  // Read amount from URL query parameters
  const amountParam = searchParams.get('amount')
  const [selectedAmount, setSelectedAmount] = useState(
    amountParam ? Number(amountParam) : null
  )

  const { data: merchant, isLoading: merchantLoading } = useMerchant(merchantId)
  const { data: amounts, isLoading: amountsLoading } = useMerchantAmounts(merchantId)

  const isLoading = merchantLoading || amountsLoading

  // Update URL when amount changes
  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    router.push(`/merchant/${merchantId}?amount=${amount}`, { scroll: false })
  }

  // Navigation preserves amount in URL
  const handleContinue = () => {
    router.push(`/checkout?merchantId=${merchantId}&amount=${selectedAmount}`)
  }

  if (isLoading) {
    return (
      <Flex justify="center" align="center" style={{ minHeight: '100vh' }}>
        <Spinner size="3" />
      </Flex>
    )
  }

  if (!merchant) {
    return (
      <Box p="8">
        <Flex direction="column" gap="4" align="center">
          <Text size="4">Merchant not found</Text>
          <Button onClick={() => router.push('/')}>Back to Home</Button>
        </Flex>
      </Box>
    )
  }

  return (
    <Box p={{ initial: '4', sm: '6', md: '8' }}>
      <Card size="3">
        {/* Merchant Header */}
        <Inset clip="padding-box" side="top" pb="current">
          <div
            style={{
              height: '240px',
              backgroundImage: `url(${
                amounts?.[0]?.backgroundImageUrl || '/images/default-merchant.jpg'
              })`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              position: 'relative',
            }}
          >
            <Button
              variant="soft"
              size="2"
              radius="full"
              style={{ position: 'absolute', top: '16px', left: '16px' }}
              onClick={() => router.back()}
            >
              ← Back
            </Button>
          </div>
        </Inset>

        {/* Merchant Content */}
        <Box p="6">
          <Flex direction="column" gap="4">
            <Heading size="6">{merchant.name}</Heading>
            <Text size="3" color="gray">
              {merchant.businessType}
            </Text>

            {/* Amount Selection */}
            <Box>
              <Text size="3" weight="bold" mb="3">
                Choose Gift Card Amount
              </Text>
              <Grid columns={{ initial: '2', sm: '3' }} gap="3">
                {amounts?.map((amount) => (
                  <Button
                    key={amount.id}
                    variant={selectedAmount === amount.amount ? 'solid' : 'outline'}
                    onClick={() => handleAmountSelect(amount.amount)}
                    size="3"
                    style={{ flex: '1 0 auto', minWidth: '100px' }}
                  >
                    <Flex direction="column" gap="1">
                      <Text size="3" weight="medium">
                        {amount.customLabel || `৳${amount.amount.toFixed(2)}`}
                      </Text>
                      {amount.customLabel && (
                        <Text size="1" color="gray">
                          ৳{amount.amount.toFixed(2)}
                        </Text>
                      )}
                    </Flex>
                  </Button>
                ))}
              </Grid>
            </Box>

            <Button
              size="3"
              style={{ width: '100%' }}
              onClick={handleContinue}
              disabled={!selectedAmount}
            >
              Continue to Checkout
            </Button>
          </Flex>
        </Box>
      </Card>
    </Box>
  )
}
```

## Best Practices Demonstrated

1. **Consistent state handling** - Loading, error, and empty states
2. **URL state management** - Bookmarkable and shareable state
3. **Radix UI components** - Consistent component usage
4. **Type safety** - TypeScript interfaces and props
5. **Responsive design** - Mobile-first breakpoints

---

**Back to**: [Frontend Overview](./README.md)

