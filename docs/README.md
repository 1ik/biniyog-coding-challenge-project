# 🎯 Complete Architecture Guide

This comprehensive guide establishes all frontend and backend best practices for the project.

## 📋 Table of Contents

### Frontend Architecture
- [Frontend Overview](./frontend/README.md) - Architecture overview and principles
- [API Client & TanStack Query](./frontend/api-client.md) - Query setup and API patterns
- [Radix UI Components](./frontend/components.md) - Component usage guidelines
- [State Management](./frontend/state-management.md) - State management philosophy
- [UI Patterns](./frontend/patterns.md) - Loading, error, and empty states
- [Component Examples](./frontend/examples.md) - Complete implementation examples

### Backend Architecture
- [Backend Overview](./backend/README.md) - Architecture overview and principles
- [Modules](./backend/modules.md) - Module organization and structure
- [Services](./backend/services.md) - Service layer patterns
- [Controllers](./backend/controllers.md) - Controller patterns and routing
- [DTOs & Validation](./backend/dto-validation.md) - Data transfer objects and validation

## 🏗️ Architecture Overview

```mermaid
graph TD
    A[Next.js Frontend] -->|TanStack Query| B[API Client]
    B -->|HTTP Requests| C[NestJS Backend]
    C -->|JSON Response| B
    B -->|React Components| A
    C -->|Services| D[Business Logic]
    C -->|Controllers| E[API Endpoints]
    D -->|DTOs| F[Data Validation]
```

## 🎯 Key Principles

### Frontend
- **TanStack Query** for optimized data fetching and caching
- **Radix UI** for accessible, professional components
- **URL State Management** for bookmarkable, shareable state
- **Consistent Patterns** for loading, error, and empty states

### Backend
- **Modular Architecture** with clear separation of concerns
- **Service Layer** for business logic encapsulation
- **DTO Validation** for type-safe data handling
- **RESTful Controllers** for clean API design

## 📚 Quick Start

1. Start with the [Frontend Overview](./frontend/README.md) or [Backend Overview](./backend/README.md)
2. Review the specific patterns you need
3. Follow the examples for implementation
4. Refer back to this guide for consistency

---

**Last Updated**: Architecture guidelines for Next.js + NestJS project

