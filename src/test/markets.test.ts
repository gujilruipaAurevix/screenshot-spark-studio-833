import { describe, expect, it } from 'vitest';
import { markets, selectAssets } from '@/data/markets';
describe('Aurevix market data', () => {
  it('contains no sample coins before an API is connected', () => {
    expect(markets).toEqual([]);
  });
  it('keeps all filters empty without market data', () => {
    expect(selectAssets('', 'all', 'rank', 'asc')).toEqual([]);
    expect(selectAssets('', 'crypto', 'price', 'desc')).toEqual([]);
    expect(selectAssets('', 'nft', 'volume', 'asc')).toEqual([]);
    expect(selectAssets('bitcoin', 'all', 'name', 'asc')).toEqual([]);
  });
});
