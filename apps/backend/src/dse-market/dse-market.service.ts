import { Injectable, Logger, ServiceUnavailableException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import * as cheerio from 'cheerio';
import { DseShareDto } from './dto/dse-share.dto';
import { DseShareResponseDto } from './dto/dse-share-response.dto';
import { DseShareQueryDto } from './dto/dse-share-query.dto';

const DSE_LATEST_URL = 'https://www.dsebd.org/latest_share_price_scroll_l.php';

interface CacheEntry {
  fetchedAt: number;
  payload: DseShareResponseDto;
}

@Injectable()
export class DseMarketService {
  private readonly logger = new Logger(DseMarketService.name);

  // simple in-memory cache to avoid hammering DSE
  private cache: CacheEntry | null = null;
  private readonly cacheTtlMs = 30 * 1000; // 30 seconds

  constructor(private readonly http: HttpService) {}

  async getLatestShares(query: DseShareQueryDto): Promise<DseShareResponseDto> {
    const now = Date.now();

    if (this.cache && now - this.cache.fetchedAt < this.cacheTtlMs) {
      return this.applyQuery(this.cache.payload, query);
    }

    const payload = await this.fetchAndParse();
    this.cache = { fetchedAt: now, payload };

    return this.applyQuery(payload, query);
  }

  private async fetchAndParse(): Promise<DseShareResponseDto> {
    let html: string;
    try {
      const resp = await firstValueFrom(this.http.get(DSE_LATEST_URL));
      html = resp.data;
    } catch (error) {
      this.logger.error('Failed to fetch DSE latest share price page', error);
      throw new ServiceUnavailableException('Unable to fetch DSE latest share prices');
    }

    const $ = cheerio.load(html);

    const { marketStatus, asOf } = this.extractHeaderMeta($);
    const rows = this.extractRows($, asOf);

    return {
      marketStatus,
      asOf,
      source: DSE_LATEST_URL,
      data: rows,
    };
  }

  private extractHeaderMeta($: cheerio.CheerioAPI): {
    marketStatus: 'Open' | 'Closed';
    asOf: string;
  } {
    const text = $.root().text();

    let marketStatus: 'Open' | 'Closed' = 'Closed';
    if (/Market Status:\s*Open/i.test(text)) {
      marketStatus = 'Open';
    }

    // Try to capture something like "Mon, 15 Dec, 25 6:19:40 PM"
    const asOfMatch = text.match(
      /\b(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),?\s+\d{1,2}\s+\w+,\s+\d{2}\s+\d{1,2}:\d{2}:\d{2}\s+[AP]M/i,
    );

    let asOfIso: string;
    if (asOfMatch) {
      const parsed = new Date(asOfMatch[0]);
      asOfIso = isNaN(parsed.getTime()) ? new Date().toISOString() : parsed.toISOString();
    } else {
      asOfIso = new Date().toISOString();
    }

    return { marketStatus, asOf: asOfIso };
  }

  private extractRows($: cheerio.CheerioAPI, asOf: string): DseShareDto[] {
    const rows: DseShareDto[] = [];

    const tables = $('table');

    // 1) Prefer the table whose header row clearly looks like the DSE price list:
    //    Sl No | TRADING CODE | LTP* | HIGH | LOW | CLOSEP* | YCP* | CHANGE | TRADE | VALUE (mn) | VOLUME
    let targetTable: cheerio.Cheerio<any> | null = null;
    tables.each((_, el) => {
      const headerRow = $(el).find('tr').first();
      const headerCells = headerRow.find('th,td');
      const headerText = headerCells
        .map((__, cell) => $(cell).text().trim().toLowerCase())
        .get()
        .join(' ');

      const looksLikePriceHeader =
        headerText.includes('trading') &&
        headerText.includes('code') &&
        headerText.includes('ltp') &&
        headerText.includes('high') &&
        headerText.includes('low') &&
        headerText.includes('close') &&
        headerText.includes('volume');

      if (looksLikePriceHeader) {
        targetTable = $(el);
        return false; // break out of .each
      }
    });

    // 2) Fallback: pick the first "large" table if we couldn't positively identify the header.
    if (!targetTable) {
      tables.each((_, el) => {
        const rowCount = $(el).find('tr').length;
        if (rowCount > 100 && !targetTable) {
          targetTable = $(el);
        }
      });
    }

    const table = targetTable ?? tables.first();

    table
      .find('tr')
      .slice(1) // skip header row
      .each((_, row) => {
        const cells = $(row)
          .find('td')
          .map((__, td) => $(td).text().trim().replace(/\s+/g, ' '))
          .get();

        // Expect at least 11 columns as per DSE layout; skip anything else.
        if (cells.length < 11) {
          return;
        }

        const [
          /* sl */,
          tradingCodeCell,
          ltpCell,
          highCell,
          lowCell,
          closeCell,
          ycpCell,
          changeCell,
          tradeCell,
          valueCell,
          volumeCell,
        ] = cells;

        const tradingCode = tradingCodeCell.split(' ')[0].trim();
        const ltp = this.parseNumber(ltpCell);
        if (ltp === null) {
          return;
        }

        const high = this.parseNumber(highCell);
        const low = this.parseNumber(lowCell);
        const close = this.parseNumber(closeCell);
        const ycp = this.parseNumber(ycpCell);
        const change = this.parseNumber(changeCell);
        const tradeCount = this.parseNumber(tradeCell);
        const valueMn = this.parseNumber(valueCell);
        const volume = this.parseNumber(volumeCell);

        let changePercent: number | null = null;
        if (change !== null && ycp !== null && ycp !== 0) {
          changePercent = (change / ycp) * 100;
        }

        rows.push({
          tradingCode,
          ltp: ltp ?? 0,
          high: high ?? 0,
          low: low ?? 0,
          close: close ?? 0,
          open: null,
          ycp: ycp ?? 0,
          change: change ?? 0,
          changePercent,
          tradeCount: tradeCount ?? 0,
          valueMn: valueMn ?? 0,
          volume: volume ?? 0,
          asOf,
        });
      });

    return rows;
  }

  private parseNumber(value: string): number | null {
    if (!value || value === '--') {
      return null;
    }

    const normalized = value.replace(/,/g, '');
    const num = Number(normalized);
    return Number.isNaN(num) ? null : num;
  }

  private applyQuery(
    payload: DseShareResponseDto,
    query: DseShareQueryDto,
  ): DseShareResponseDto {
    const { limit, offset } = query;
    const start = offset ?? 0;
    const end = limit ? start + limit : undefined;

    return {
      ...payload,
      data: payload.data.slice(start, end),
    };
  }
}


