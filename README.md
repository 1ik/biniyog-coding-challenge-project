# Biniyog Coding Challenge Project

Multi-app project with Next.js frontend and NestJS backend.

## 📚 Architecture Documentation

**All architecture guidelines and best practices are documented in `/docs`.**

Before starting development, please read:
- [Complete Architecture Guide](./docs/README.md) - Main entry point with full documentation

### Quick Links
- [Frontend Architecture](./docs/frontend/README.md) - Next.js + TanStack Query + Radix UI
- [Backend Architecture](./docs/backend/README.md) - NestJS patterns and best practices

## 🎯 Key Principles

### Frontend
- TanStack Query for data fetching
- Radix UI components exclusively
- URL state management for bookmarkable state
- Consistent loading/error/empty states

### Backend
- Modular architecture with feature-based organization
- Service layer for business logic
- DTO validation for all inputs
- RESTful controllers

## 🚀 Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Installation

```bash
# Install dependencies for all packages
pnpm install
```

### Development

```bash
# Run both frontend and backend in development mode
pnpm dev

# Or run them separately:
pnpm dev:frontend  # Frontend on http://localhost:3000
pnpm dev:backend   # Backend on http://localhost:3001
```

### Environment Setup

1. Copy environment files:
   ```bash
   cp apps/frontend/.env.example apps/frontend/.env.local
   cp apps/backend/.env.example apps/backend/.env
   ```

2. Update environment variables as needed

### Building

```bash
# Build all packages
pnpm build

# Build specific package
pnpm build:frontend
pnpm build:backend
```

### Project Structure

```
.
├── apps/
│   ├── frontend/          # Next.js frontend application
│   └── backend/           # NestJS backend application
├── docs/                  # Architecture documentation
└── package.json          # Root workspace configuration
```

### Next Steps

1. Read the [Architecture Guide](./docs/README.md)
2. Review frontend or backend specific documentation
3. Follow the patterns and examples provided
4. Maintain consistency with documented guidelines

## 📖 Documentation Structure

```
docs/
├── README.md              # Main architecture guide
├── frontend/              # Frontend patterns and examples
│   ├── README.md
│   ├── api-client.md
│   ├── components.md
│   ├── state-management.md
│   ├── patterns.md
│   └── examples.md
└── backend/               # Backend patterns and examples
    ├── README.md
    ├── modules.md
    ├── services.md
    ├── controllers.md
    └── dto-validation.md
```

---

**For AI Agents**: See `.cursorrules` file for mandatory guidelines and references to this documentation.

