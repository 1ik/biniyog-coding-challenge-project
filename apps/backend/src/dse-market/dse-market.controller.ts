import { Controller, Get, Query } from '@nestjs/common';
import { DseMarketService } from './dse-market.service';
import { DseShareQueryDto } from './dto/dse-share-query.dto';
import { DseShareResponseDto } from './dto/dse-share-response.dto';

@Controller({ path: 'v1/market/dse/shares' })
export class DseMarketController {
  constructor(private readonly dseMarketService: DseMarketService) {}

  @Get()
  async getLatestShares(@Query() query: DseShareQueryDto): Promise<DseShareResponseDto> {
    return this.dseMarketService.getLatestShares(query);
  }
}


