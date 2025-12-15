import { ApiProperty } from '@nestjs/swagger';
import { DseShareDto } from './dse-share.dto';

export class DseShareResponseDto {
  @ApiProperty({ enum: ['Open', 'Closed'], example: 'Closed' })
  marketStatus: 'Open' | 'Closed';

  @ApiProperty({
    example: '2025-12-15T12:19:40.000Z',
    description: 'Timestamp parsed from the DSE page or scrape time',
  })
  asOf: string;

  @ApiProperty({
    example: 'https://www.dsebd.org/latest_share_price_scroll_l.php',
  })
  source: string;

  @ApiProperty({ type: () => [DseShareDto] })
  data: DseShareDto[];
}


