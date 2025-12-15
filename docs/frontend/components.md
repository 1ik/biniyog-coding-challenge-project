# Radix UI Component Patterns

## Component Selection Guide

Always prefer Radix UI components over native HTML elements for consistency and accessibility.

| Use Case | Component | Avoid |
|----------|-----------|-------|
| Layout container | `Box` | `div` |
| Flexible layout | `Flex` | `div` with `display: flex` |
| Grid layout | `Grid` | `div` with `display: grid` |
| Text content | `Text` | `p`, `span` |
| Headings | `Heading` | `h1-h6` |
| Cards | `Card` | `div` with border/shadow |
| Buttons | `Button` | `button` |

## Basic Usage

### Layout Components

```typescript
import { Box, Flex, Grid } from '@giftcard/ui'

// Container
<Box p="4" m="2">Content</Box>

// Flexible layout
<Flex gap="3" align="center" justify="between">
  <Box>Item 1</Box>
  <Box>Item 2</Box>
</Flex>

// Grid layout
<Grid columns={{ initial: '1', sm: '2', md: '3' }} gap="4">
  <Box>Item 1</Box>
  <Box>Item 2</Box>
  <Box>Item 3</Box>
</Grid>
```

### Typography Components

```typescript
import { Heading, Text } from '@giftcard/ui'

<Heading size="6" mb="4">Page Title</Heading>
<Text size="2" color="gray">Description text</Text>
<Text as="p" size="3" weight="bold">Bold paragraph</Text>
```

### Card Components

```typescript
import { Card, Inset } from '@giftcard/ui'

<Card size="2" variant="surface">
  <Inset clip="padding-box" side="top" pb="current">
    <img src="image.jpg" alt="Card image" />
  </Inset>
  <Box p="4">
    <Text>Card content</Text>
  </Box>
</Card>
```

### Button Components

```typescript
import { Button } from '@giftcard/ui'

<Button variant="solid" size="3" radius="full">
  Click Me
</Button>

<Button variant="outline" size="2" disabled>
  Disabled
</Button>
```

## Responsive Design

Use responsive props for mobile-first design:

```typescript
<Grid 
  columns={{ initial: '1', xs: '2', sm: '3', md: '4' }} 
  gap={{ initial: '2', sm: '4' }}
>
  {/* Grid items */}
</Grid>

<Box p={{ initial: '4', sm: '6', md: '8' }}>
  Responsive padding
</Box>
```

## Component Composition

Compose complex components from simple primitives:

```typescript
<Card size="3">
  <Flex direction="column" gap="4">
    <Heading size="5">Title</Heading>
    <Text>Description</Text>
    <Flex gap="3" justify="end">
      <Button variant="soft">Cancel</Button>
      <Button variant="solid">Confirm</Button>
    </Flex>
  </Flex>
</Card>
```

## Best Practices

1. **Always use Radix UI components** - Never use native HTML elements for styled components
2. **Use responsive props** - Mobile-first approach with breakpoints
3. **Compose from primitives** - Build complex UIs from simple components
4. **Maintain consistency** - Use the same component patterns throughout

---

**Next**: [State Management](./state-management.md)

