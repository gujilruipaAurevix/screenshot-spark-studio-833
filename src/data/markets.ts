export type Asset = {
  id: number;
  rank: number;
  name: string;
  ticker: string;
  icon: string;
  price: number;
  displayPrice: string;
  change: number;
  change7d: number;
  volume: number;
  marketCap: number;
  category: 'crypto' | 'nft';
};

export type CoinMarketCapListing = {
  id: number;
  name: string;
  symbol: string;
  slug: string;
  cmc_rank: number;
  quote: {
    USD: {
      price: number;
      volume_24h: number;
      percent_change_24h: number;
      percent_change_7d: number;
      market_cap: number;
    };
  };
};

export type AssetFilter = 'all' | 'crypto' | 'nft';
export type SortKey = 'rank' | 'name' | 'price' | 'change' | 'change7d' | 'volume' | 'marketCap';

export function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    ...(price >= 1
      ? { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      : { maximumSignificantDigits: 6 }),
  }).format(price);
}

export function mapListings(listings: CoinMarketCapListing[]): Asset[] {
  return listings.map(listing => ({
    id: listing.id,
    rank: listing.cmc_rank,
    name: listing.name,
    ticker: listing.symbol,
    icon: `https://s2.coinmarketcap.com/static/img/coins/64x64/${listing.id}.png`,
    price: listing.quote.USD.price,
    displayPrice: formatPrice(listing.quote.USD.price),
    change: listing.quote.USD.percent_change_24h,
    change7d: listing.quote.USD.percent_change_7d,
    volume: listing.quote.USD.volume_24h,
    marketCap: listing.quote.USD.market_cap,
    category: 'crypto',
  }));
}

export function selectAssets(assets: Asset[], query: string, filter: AssetFilter, key: SortKey, direction: 'asc' | 'desc') {
  const term = query.trim().toLowerCase();
  return assets
    .filter(asset => (filter === 'all' || asset.category === filter) && `${asset.name} ${asset.ticker}`.toLowerCase().includes(term))
    .sort((a, b) => {
      const left = a[key];
      const right = b[key];
      const order = typeof left === 'string' && typeof right === 'string' ? left.localeCompare(right) : Number(left) - Number(right);
      return direction === 'asc' ? order : -order;
    });
}
