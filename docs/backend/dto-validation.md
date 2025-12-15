# DTOs and Validation

## DTO Overview

Data Transfer Objects (DTOs) define the structure of data sent to and received from your API. They provide type safety and validation.

## Basic DTO Pattern

```typescript
// src/merchants/dto/create-merchant.dto.ts
export class CreateMerchantDto {
  name: string
  businessType: string
  description?: string
}
```

## DTO with Validation

Use class-validator decorators for validation:

```typescript
// src/merchants/dto/create-merchant.dto.ts
import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator'

export class CreateMerchantDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string

  @IsString()
  @IsNotEmpty()
  businessType: string

  @IsString()
  @IsOptional()
  @MaxLength(500)
  description?: string
}
```

## Common Validation Decorators

```typescript
import {
  IsString,
  IsNumber,
  IsEmail,
  IsBoolean,
  IsOptional,
  IsNotEmpty,
  MinLength,
  MaxLength,
  Min,
  Max,
  IsEnum,
  IsArray,
  ValidateNested,
} from 'class-validator'
import { Type } from 'class-transformer'

export class CreateMerchantDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(100)
  name: string

  @IsEmail()
  email: string

  @IsNumber()
  @Min(0)
  @Max(1000000)
  amount: number

  @IsEnum(['Food', 'Fashion', 'Lifestyle'])
  businessType: string

  @IsBoolean()
  @IsOptional()
  isActive?: boolean

  @IsArray()
  @IsString({ each: true })
  tags: string[]

  @ValidateNested()
  @Type(() => AddressDto)
  address: AddressDto
}
```

## Update DTO Pattern

Use PartialType for update DTOs:

```typescript
// src/merchants/dto/update-merchant.dto.ts
import { PartialType } from '@nestjs/mapped-types'
import { CreateMerchantDto } from './create-merchant.dto'

export class UpdateMerchantDto extends PartialType(CreateMerchantDto) {
  // All fields from CreateMerchantDto are now optional
}
```

## Nested DTOs

Handle complex nested objects:

```typescript
// src/merchants/dto/address.dto.ts
import { IsString, IsNotEmpty } from 'class-validator'

export class AddressDto {
  @IsString()
  @IsNotEmpty()
  street: string

  @IsString()
  @IsNotEmpty()
  city: string

  @IsString()
  @IsNotEmpty()
  country: string
}

// Use in parent DTO
import { ValidateNested } from 'class-validator'
import { Type } from 'class-transformer'

export class CreateMerchantDto {
  // ... other fields

  @ValidateNested()
  @Type(() => AddressDto)
  address: AddressDto
}
```

## Query DTO Pattern

Validate query parameters:

```typescript
// src/merchants/dto/query-merchant.dto.ts
import { IsOptional, IsNumber, Min, Max, IsString } from 'class-validator'
import { Type } from 'class-transformer'

export class QueryMerchantDto {
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  page?: number = 1

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  limit?: number = 10

  @IsOptional()
  @IsString()
  category?: string
}
```

## Using DTOs in Controllers

Enable validation globally or per controller:

```typescript
// main.ts - Global validation
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
  const app = await NestFactory.create(AppModule)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip non-whitelisted properties
      forbidNonWhitelisted: true, // Throw error for non-whitelisted
      transform: true, // Transform payloads to DTO instances
    }),
  )
  await app.listen(3000)
}
```

```typescript
// Controller usage
@Controller('merchants')
export class MerchantsController {
  @Post()
  create(@Body() createMerchantDto: CreateMerchantDto) {
    // DTO is validated and transformed automatically
    return this.merchantsService.create(createMerchantDto)
  }

  @Get()
  findAll(@Query() query: QueryMerchantDto) {
    // Query parameters are validated
    return this.merchantsService.findAll(query)
  }
}
```

## Custom Validation

Create custom validators for complex validation:

```typescript
// src/common/validators/is-unique.validator.ts
import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator'

@ValidatorConstraint({ async: true })
export class IsUniqueConstraint implements ValidatorConstraintInterface {
  async validate(value: any, args: any) {
    // Custom validation logic
    return true // or false
  }
}

export function IsUnique(validationOptions?: ValidationOptions) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      constraints: [],
      validator: IsUniqueConstraint,
    })
  }
}

// Usage
export class CreateMerchantDto {
  @IsUnique({ message: 'Merchant name must be unique' })
  name: string
}
```

## Best Practices

1. **Use DTOs for all inputs** - Never use raw request bodies
2. **Validate at boundaries** - Validate all incoming data
3. **Use appropriate decorators** - Choose the right validator
4. **Transform types** - Use class-transformer for type conversion
5. **Custom validators** - Create reusable validators for complex rules
6. **Error messages** - Provide clear validation error messages

---

**Back to**: [Backend Overview](./README.md)

