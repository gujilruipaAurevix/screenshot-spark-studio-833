import { describe, expect, it } from 'vitest';
import { markets, selectAssets } from '@/data/markets';
describe('Coinstax market data', () => {
  it('preserves the nine supplied prices, changes and volumes', () => {
    expect(markets.slice(0,9).map(a => [a.ticker, a.displayPrice, a.change, a.volume])).toEqual([
      ['MATIC','$49.08',-2.05,215905327], ['BTC','$96,983.83',10.77,23184332461],
      ['DOGE','$0.152',-9.3,843005589], ['ETH','$3,109.36',.02,11246694198],
      ['XRP','$0.5143',-1.39,829208731], ['USDT','$0.9999',.08,46638363932],
      ['PYTH','$0.4444',4.51,477290430], ['APT','$8.28',-2.47,114189087],
      ['STX','$2.01',-.84,66030128],
    ]);
  });
  it('searches live by asset name and ticker', () => {
    expect(selectAssets(' bTc ', 'all', 'rank', 'asc').map(a => a.name)).toEqual(['Bitcoin']);
    expect(selectAssets('pyth', 'all', 'rank', 'asc').map(a => a.ticker)).toEqual(['PYTH']);
  });
  it('filters NFTs without showing cryptocurrencies', () => {
    expect(selectAssets('', 'nft', 'rank', 'asc')).toEqual([]);
    expect(selectAssets('', 'crypto', 'rank', 'asc')).toHaveLength(12);
  });
  it('sorts prices numerically in both directions', () => {
    expect(selectAssets('', 'all', 'price', 'asc')[0]?.ticker).toBe('DOGE');
    expect(selectAssets('', 'all', 'price', 'desc')[0]?.ticker).toBe('BTC');
  });
});