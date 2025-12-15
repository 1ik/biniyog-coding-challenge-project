# Frontend

Next.js frontend application for Biniyog.

## Development

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

## Architecture

This frontend follows the architecture guidelines in `/docs/frontend`:
- TanStack Query for all API calls
- Radix UI components exclusively
- URL state management for bookmarkable state
- Consistent loading/error/empty states

## Environment Variables

Create a `.env.local` file:

```
NEXT_PUBLIC_API_URL=http://localhost:3001
```

