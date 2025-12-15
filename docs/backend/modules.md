# Module Organization and Structure

## Module Overview

Modules are the building blocks of a NestJS application. They organize related functionality and provide dependency injection boundaries.

## Feature Module Structure

Organize modules by feature for better maintainability:

```
src/
  merchants/
    merchants.module.ts
    merchants.controller.ts
    merchants.service.ts
    dto/
      create-merchant.dto.ts
      update-merchant.dto.ts
    entities/
      merchant.entity.ts
```

## Basic Module Pattern

```typescript
// src/merchants/merchants.module.ts
import { Module } from '@nestjs/common'
import { MerchantsController } from './merchants.controller'
import { MerchantsService } from './merchants.service'

@Module({
  controllers: [MerchantsController],
  providers: [MerchantsService],
  exports: [MerchantsService], // Export if used by other modules
})
export class MerchantsModule {}
```

## Module with Dependencies

Import other modules when you need their services:

```typescript
// src/merchants/merchants.module.ts
import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { MerchantsController } from './merchants.controller'
import { MerchantsService } from './merchants.service'
import { Merchant } from './entities/merchant.entity'
import { UsersModule } from '../users/users.module'

@Module({
  imports: [
    TypeOrmModule.forFeature([Merchant]), // Database entities
    UsersModule, // Import other feature modules
  ],
  controllers: [MerchantsController],
  providers: [MerchantsService],
  exports: [MerchantsService],
})
export class MerchantsModule {}
```

## Global Module

Use global modules sparingly for services used across the entire application:

```typescript
// src/config/config.module.ts
import { Global, Module } from '@nestjs/common'
import { ConfigService } from './config.service'

@Global()
@Module({
  providers: [ConfigService],
  exports: [ConfigService],
})
export class ConfigModule {}
```

## App Module

The root module that ties everything together:

```typescript
// src/app.module.ts
import { Module } from '@nestjs/common'
import { MerchantsModule } from './merchants/merchants.module'
import { UsersModule } from './users/users.module'
import { ConfigModule } from './config/config.module'

@Module({
  imports: [
    ConfigModule,
    MerchantsModule,
    UsersModule,
  ],
})
export class AppModule {}
```

## Best Practices

1. **Feature-based organization** - Group related functionality together
2. **Export services** - Only export what other modules need
3. **Import dependencies** - Explicitly import required modules
4. **Avoid circular dependencies** - Structure modules to prevent cycles
5. **Use global modules sparingly** - Only for truly global services

---

**Next**: [Services](./services.md)

