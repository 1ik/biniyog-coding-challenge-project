# Frontend Architecture Overview

## 🏗️ Architecture Principles

The frontend is built with **Next.js**, **TanStack Query**, and **Radix UI** components, following a unified architecture that ensures consistency, performance, and maintainability.

## 📦 Technology Stack

- **Next.js** - React framework with App Router
- **TanStack Query** - Data fetching, caching, and synchronization
- **Radix UI** - Accessible, unstyled component primitives
- **TypeScript** - Type-safe development

## 🎯 Core Concepts

### 1. Data Fetching
- All API calls go through TanStack Query
- Automatic caching and background refetching
- Optimistic updates for better UX

### 2. Component Library
- Use Radix UI components exclusively
- Consistent styling and behavior
- Accessible by default

### 3. State Management
- **URL State** for bookmarkable, shareable state
- **Context API** for global application state
- **Local State** for component-specific state

### 4. Error Handling
- Consistent error states across all components
- User-friendly error messages
- Retry mechanisms where appropriate

## 📚 Documentation Structure

- [API Client & TanStack Query](./api-client.md) - Setup and query patterns
- [Radix UI Components](./components.md) - Component usage guidelines
- [State Management](./state-management.md) - State management patterns
- [UI Patterns](./patterns.md) - Loading, error, and empty states
- [Component Examples](./examples.md) - Complete implementation examples

## 🚀 Quick Start

1. Set up the [Query Provider](./api-client.md#setup-query-provider)
2. Create [API service hooks](./api-client.md#api-service-layer)
3. Build components using [Radix UI patterns](./components.md)
4. Implement [state management](./state-management.md) as needed
5. Follow [UI patterns](./patterns.md) for consistent UX

---

**Next**: [API Client & TanStack Query](./api-client.md)

