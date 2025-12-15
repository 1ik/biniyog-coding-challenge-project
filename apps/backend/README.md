# Backend API

NestJS backend for the Biniyog project.

## Prerequisites

- Docker and Docker Compose installed
- pnpm installed

## Setup

### 1. Start MySQL Database

```bash
# From project root, start MySQL container
docker-compose up -d mysql

# Check if MySQL is running
docker-compose ps
```

### 2. Environment Configuration

Copy the example environment file and update as needed:

```bash
cp .env.example .env
```

The `.env` file should contain:
- `DB_HOST=localhost`
- `DB_PORT=3306`
- `DB_USERNAME=biniyog`
- `DB_PASSWORD=biniyog_password`
- `DB_DATABASE=biniyog`

### 3. Install Dependencies

```bash
pnpm install
```

## Development

```bash
# Run in development mode
pnpm start:dev

# Build
pnpm build

# Run production
pnpm start:prod
```

## Database

The MySQL database is managed via Docker Compose. The database will automatically create tables based on TypeORM entities when `synchronize: true` is enabled (development only).

### User Entity

The `User` entity is located at `src/users/entities/user.entity.ts` with the following fields:
- `id`: Auto-generated integer primary key
- `name`: String
- `email`: String

## Architecture

This backend follows the architecture guidelines in `/docs/backend`:
- Modular architecture with feature-based organization
- Service layer for business logic
- DTO validation for all inputs
- RESTful controllers
- TypeORM for database access

