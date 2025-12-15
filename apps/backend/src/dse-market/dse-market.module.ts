import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { DseMarketController } from './dse-market.controller';
import { DseMarketService } from './dse-market.service';

@Module({
  imports: [HttpModule],
  controllers: [DseMarketController],
  providers: [DseMarketService],
})
export class DseMarketModule {}


