import { ApiProperty } from '@nestjs/swagger';

export class DseShareDto {
  @ApiProperty({ example: 'WALTONHIL' })
  tradingCode: string;

  @ApiProperty({ example: 373.3 })
  ltp: number;

  @ApiProperty({ example: 378.8 })
  high: number;

  @ApiProperty({ example: 372.9 })
  low: number;

  @ApiProperty({ example: 373.3 })
  close: number;

  @ApiProperty({
    example: null,
    nullable: true,
    description:
      'Open price is not available in the DSE latest share price table; kept for future extension.',
  })
  open: number | null;

  @ApiProperty({ example: 376.2 })
  ycp: number;

  @ApiProperty({ example: -2.9 })
  change: number;

  @ApiProperty({ example: -0.78, nullable: true, description: 'Percentage change vs YCP/OAP' })
  changePercent: number | null;

  @ApiProperty({ example: 292 })
  tradeCount: number;

  @ApiProperty({
    example: 1.933,
    description: 'Traded value in million BDT (as shown in the DSE table)',
  })
  valueMn: number;

  @ApiProperty({ example: 5157 })
  volume: number;

  @ApiProperty({
    example: '2025-12-15T12:19:40.000Z',
    description: 'Timestamp when the data was scraped or as reported by DSE',
  })
  asOf: string;
}


