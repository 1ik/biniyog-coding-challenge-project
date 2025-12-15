# Controller Patterns and Routing

## Controller Overview

Controllers handle HTTP requests and responses. They should be thin, delegating business logic to services.

## Basic Controller Pattern

```typescript
// src/merchants/merchants.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common'
import { MerchantsService } from './merchants.service'
import { CreateMerchantDto } from './dto/create-merchant.dto'
import { UpdateMerchantDto } from './dto/update-merchant.dto'

@Controller('merchants')
export class MerchantsController {
  constructor(private readonly merchantsService: MerchantsService) {}

  @Post()
  create(@Body() createMerchantDto: CreateMerchantDto) {
    return this.merchantsService.create(createMerchantDto)
  }

  @Get()
  findAll() {
    return this.merchantsService.findAll()
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.merchantsService.findOne(+id)
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMerchantDto: UpdateMerchantDto,
  ) {
    return this.merchantsService.update(+id, updateMerchantDto)
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.merchantsService.remove(+id)
  }
}
```

## Controller with Status Codes

Explicitly set HTTP status codes:

```typescript
import { HttpCode, HttpStatus } from '@nestjs/common'

@Controller('merchants')
export class MerchantsController {
  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createMerchantDto: CreateMerchantDto) {
    return this.merchantsService.create(createMerchantDto)
  }

  @Get()
  @HttpCode(HttpStatus.OK)
  findAll() {
    return this.merchantsService.findAll()
  }
}
```

## Controller with Query Parameters

Handle query parameters for filtering and pagination:

```typescript
import { Query } from '@nestjs/common'

@Controller('merchants')
export class MerchantsController {
  @Get()
  findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10',
    @Query('category') category?: string,
  ) {
    return this.merchantsService.findAll({
      page: +page,
      limit: +limit,
      category,
    })
  }
}
```

## Controller with Route Prefix

Use route prefixes for API versioning:

```typescript
@Controller({ path: 'merchants', version: '1' })
export class MerchantsController {
  // Routes will be prefixed with /v1/merchants
}
```

## Nested Routes

Handle nested resources:

```typescript
@Controller('merchants')
export class MerchantsController {
  @Get(':id/amounts')
  findAmounts(@Param('id') id: string) {
    return this.merchantsService.findAmounts(+id)
  }

  @Post(':id/amounts')
  createAmount(
    @Param('id') id: string,
    @Body() createAmountDto: CreateAmountDto,
  ) {
    return this.merchantsService.createAmount(+id, createAmountDto)
  }
}
```

## Controller with DTOs

Use DTOs for type-safe request handling:

```typescript
@Controller('merchants')
export class MerchantsController {
  @Post()
  create(@Body() createMerchantDto: CreateMerchantDto) {
    // createMerchantDto is validated and typed
    return this.merchantsService.create(createMerchantDto)
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateMerchantDto: UpdateMerchantDto,
  ) {
    return this.merchantsService.update(+id, updateMerchantDto)
  }
}
```

## Error Handling

Controllers automatically handle exceptions thrown by services:

```typescript
@Controller('merchants')
export class MerchantsController {
  @Get(':id')
  async findOne(@Param('id') id: string) {
    // If service throws NotFoundException, it's automatically handled
    return this.merchantsService.findOne(+id)
  }
}
```

## Best Practices

1. **Keep controllers thin** - Delegate to services
2. **Use DTOs** - Type-safe request/response handling
3. **Set status codes** - Be explicit about HTTP status codes
4. **Handle errors** - Let NestJS handle exceptions automatically
5. **Use decorators** - Leverage NestJS decorators for clean code
6. **RESTful routes** - Follow REST conventions

---

**Next**: [DTOs & Validation](./dto-validation.md)

