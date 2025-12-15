# Service Layer Patterns

## Service Overview

Services contain business logic and are the core of your application. They should be focused, testable, and reusable.

## Basic Service Pattern

```typescript
// src/merchants/merchants.service.ts
import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { Merchant } from './entities/merchant.entity'
import { CreateMerchantDto } from './dto/create-merchant.dto'
import { UpdateMerchantDto } from './dto/update-merchant.dto'

@Injectable()
export class MerchantsService {
  constructor(
    @InjectRepository(Merchant)
    private merchantRepository: Repository<Merchant>,
  ) {}

  async create(createMerchantDto: CreateMerchantDto): Promise<Merchant> {
    const merchant = this.merchantRepository.create(createMerchantDto)
    return this.merchantRepository.save(merchant)
  }

  async findAll(): Promise<Merchant[]> {
    return this.merchantRepository.find()
  }

  async findOne(id: number): Promise<Merchant> {
    return this.merchantRepository.findOne({ where: { id } })
  }

  async update(id: number, updateMerchantDto: UpdateMerchantDto): Promise<Merchant> {
    await this.merchantRepository.update(id, updateMerchantDto)
    return this.findOne(id)
  }

  async remove(id: number): Promise<void> {
    await this.merchantRepository.delete(id)
  }
}
```

## Service with Business Logic

Encapsulate complex business logic in services:

```typescript
@Injectable()
export class MerchantsService {
  constructor(
    @InjectRepository(Merchant)
    private merchantRepository: Repository<Merchant>,
    private configService: ConfigService, // Inject other services
  ) {}

  async create(createMerchantDto: CreateMerchantDto): Promise<Merchant> {
    // Business logic validation
    if (await this.isDuplicateName(createMerchantDto.name)) {
      throw new ConflictException('Merchant name already exists')
    }

    // Transform data
    const merchant = this.merchantRepository.create({
      ...createMerchantDto,
      slug: this.generateSlug(createMerchantDto.name),
    })

    return this.merchantRepository.save(merchant)
  }

  private async isDuplicateName(name: string): Promise<boolean> {
    const existing = await this.merchantRepository.findOne({
      where: { name },
    })
    return !!existing
  }

  private generateSlug(name: string): string {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
  }
}
```

## Service with Error Handling

Handle errors appropriately:

```typescript
import { Injectable, NotFoundException } from '@nestjs/common'

@Injectable()
export class MerchantsService {
  async findOne(id: number): Promise<Merchant> {
    const merchant = await this.merchantRepository.findOne({ where: { id } })
    
    if (!merchant) {
      throw new NotFoundException(`Merchant with ID ${id} not found`)
    }
    
    return merchant
  }
}
```

## Service Dependencies

Inject other services through constructor:

```typescript
@Injectable()
export class MerchantsService {
  constructor(
    @InjectRepository(Merchant)
    private merchantRepository: Repository<Merchant>,
    private usersService: UsersService, // Inject other services
    private emailService: EmailService,
  ) {}

  async create(createMerchantDto: CreateMerchantDto, userId: number): Promise<Merchant> {
    const user = await this.usersService.findOne(userId)
    const merchant = this.merchantRepository.create({
      ...createMerchantDto,
      ownerId: user.id,
    })
    
    const savedMerchant = await this.merchantRepository.save(merchant)
    
    // Use other services
    await this.emailService.sendWelcomeEmail(user.email, merchant.name)
    
    return savedMerchant
  }
}
```

## Best Practices

1. **Single responsibility** - Each service should have one clear purpose
2. **Business logic only** - Keep HTTP concerns in controllers
3. **Dependency injection** - Use constructor injection
4. **Error handling** - Throw appropriate exceptions
5. **Private methods** - Use private methods for internal logic
6. **Async/await** - Use async/await for asynchronous operations

---

**Next**: [Controllers](./controllers.md)

