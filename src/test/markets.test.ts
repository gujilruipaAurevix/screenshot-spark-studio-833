import { describe, expect, it } from 'vitest';
import { mapListings, selectAssets, type CoinMarketCapListing } from '@/data/markets';

const listing: CoinMarketCapListing = {
  id: 1,
  name: 'Bitcoin',
  symbol: 'BTC',
  slug: 'bitcoin',
  cmc_rank: 1,
  quote: { USD: { price: 46452.66791990469, volume_24h: 30524105061.42717, percent_change_24h: -1.888811513156, percent_change_7d: -23.557371458781, market_cap: 934624194598.3884 } },
};

describe('Aurevix market data', () => {
  it('does not invent coins when CoinMarketCap returns no listings', () => {
    expect(mapListings([])).toEqual([]);
  });
  it('maps CoinMarketCap prices and changes without altering their values', () => {
    const asset = mapListings([listing])[0];
    expect(asset?.price).toBe(46452.66791990469);
    expect(asset?.displayPrice).toBe('$46,452.67');
    expect(asset?.change).toBe(-1.888811513156);
    expect(asset?.change7d).toBe(-23.557371458781);
    expect(asset?.volume).toBe(30524105061.42717);
    expect(asset?.marketCap).toBe(934624194598.3884);
  });
  it('searches API results by name or ticker', () => {
    const assets = mapListings([listing]);
    expect(selectAssets(assets, 'btc', 'all', 'rank', 'asc')).toHaveLength(1);
    expect(selectAssets(assets, 'ethereum', 'all', 'rank', 'asc')).toEqual([]);
  });
  it('keeps the NFT filter empty for cryptocurrency listings', () => {
    expect(selectAssets(mapListings([listing]), '', 'nft', 'rank', 'asc')).toEqual([]);
  });
  it('sorts API prices numerically', () => {
    const cheaper = { ...listing, id: 2, name: 'Example', symbol: 'EX', cmc_rank: 2, quote: { USD: { ...listing.quote.USD, price: 10 } } };
    const assets = mapListings([listing, cheaper]);
    expect(selectAssets(assets, '', 'all', 'price', 'asc').map(asset => asset.price)).toEqual([10, 46452.66791990469]);
  });
});
