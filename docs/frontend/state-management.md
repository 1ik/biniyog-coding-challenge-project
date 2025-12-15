# State Management Philosophy

## URL State Management

Use URL parameters for state that should be bookmarkable, shareable, or persist across refreshes.

### When to Use URL State

- Simple state that should be bookmarkable
- State that should persist across refreshes
- State that should be shareable via URL
- Simple navigation flows

### Implementation Pattern

```typescript
'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useState, useEffect } from 'react'

export function MerchantPage({ params }: { params: { id: string } }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  // 1. Read from URL
  const amountParam = searchParams.get('amount')
  const [selectedAmount, setSelectedAmount] = useState(
    amountParam ? Number(amountParam) : null
  )

  // 2. Update URL on change
  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount)
    router.push(`/merchant/${params.id}?amount=${amount}`, { scroll: false })
  }

  // 3. Pass via URL to next page
  const handleContinue = () => {
    router.push(`/checkout?merchantId=${params.id}&amount=${selectedAmount}`)
  }

  return (
    // Component JSX
  )
}
```

### Benefits

- ✅ Bookmarkable URLs
- ✅ Refresh-safe state
- ✅ Browser navigation support
- ✅ Simple implementation
- ✅ Easy debugging

### When NOT to Use URL State

- Complex nested state objects
- Sensitive or private data
- Frequently changing state
- State that shouldn't be in URL

## Context API

Use Context API for global application state that doesn't belong in URL.

### When to Use Context

- User authentication state
- Theme preferences
- Global UI state (modals, notifications)
- Shared data across many components

### Implementation Pattern

```typescript
'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface AuthContextType {
  user: User | null
  setUser: (user: User | null) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
```

## Local State

Use `useState` for component-specific state that doesn't need to be shared.

### When to Use Local State

- Form input values
- UI toggle states (dropdowns, modals)
- Component-specific calculations
- Temporary state

## Decision Tree

1. **Is the state simple and bookmarkable?** → Use URL parameters
2. **Is the state complex but global?** → Use Context API
3. **Is the state frequently changing?** → Use local state or state management library
4. **Is the state component-specific?** → Use `useState`

## Best Practices

1. **Start with URL state** - If it can be in URL, put it there
2. **Use Context sparingly** - Only for truly global state
3. **Keep state close to usage** - Don't lift state unnecessarily
4. **Avoid prop drilling** - Use Context if passing through many levels

---

**Next**: [UI Patterns](./patterns.md)

