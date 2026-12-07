export type Asset = { rank: number; name: string; ticker: string; icon: string; price: number; displayPrice: string; change: number; volume: number; marketCap: number; category: 'crypto' | 'nft' };
export const markets: Asset[] = [
  { rank: 1, name: 'Polygon', ticker: 'MATIC', icon: 'polygon', price: 49.08, displayPrice: '$49.08', change: -2.05, volume: 215905327, marketCap: 4849000000, category: 'crypto' },
  { rank: 2, name: 'Bitcoin', ticker: 'BTC', icon: 'bitcoin', price: 96983.83, displayPrice: '$96,983.83', change: 10.77, volume: 23184332461, marketCap: 1920000000000, category: 'crypto' },
  { rank: 3, name: 'Dogecoin', ticker: 'DOGE', icon: 'dogecoin', price: .152, displayPrice: '$0.152', change: -9.30, volume: 843005589, marketCap: 21900000000, category: 'crypto' },
  { rank: 4, name: 'Ethereum', ticker: 'ETH', icon: 'ethereum', price: 3109.36, displayPrice: '$3,109.36', change: .02, volume: 11246694198, marketCap: 374500000000, category: 'crypto' },
  { rank: 5, name: 'XRP', ticker: 'XRP', icon: 'xrp', price: .5143, displayPrice: '$0.5143', change: -1.39, volume: 829208731, marketCap: 28800000000, category: 'crypto' },
  { rank: 6, name: 'Tether', ticker: 'USDT', icon: 'tether', price: .9999, displayPrice: '$0.9999', change: .08, volume: 46638363932, marketCap: 111600000000, category: 'crypto' },
  { rank: 7, name: 'Pyth Network', ticker: 'PYTH', icon: 'pyth', price: .4444, displayPrice: '$0.4444', change: 4.51, volume: 477290430, marketCap: 1610000000, category: 'crypto' },
  { rank: 8, name: 'Aptos', ticker: 'APT', icon: 'aptos', price: 8.28, displayPrice: '$8.28', change: -2.47, volume: 114189087, marketCap: 3620000000, category: 'crypto' },
  { rank: 9, name: 'Stacks', ticker: 'STX', icon: 'stacks', price: 2.01, displayPrice: '$2.01', change: -.84, volume: 66030128, marketCap: 2950000000, category: 'crypto' },
  { rank: 10, name: 'Solana', ticker: 'SOL', icon: 'solana', price: 172.64, displayPrice: '$172.64', change: 3.42, volume: 2456781900, marketCap: 79800000000, category: 'crypto' },
  { rank: 11, name: 'BNB', ticker: 'BNB', icon: 'bnb', price: 601.28, displayPrice: '$601.28', change: 1.25, volume: 1452300180, marketCap: 88600000000, category: 'crypto' },
  { rank: 12, name: 'Cardano', ticker: 'ADA', icon: 'cardano', price: .4582, displayPrice: '$0.4582', change: -1.62, volume: 286710493, marketCap: 16300000000, category: 'crypto' },
];
export type AssetFilter = 'all' | 'crypto' | 'nft';
export type SortKey = 'rank' | 'name' | 'price' | 'change' | 'volume' | 'marketCap';
export function selectAssets(query: string, filter: AssetFilter, key: SortKey, direction: 'asc' | 'desc') {
  const term = query.trim().toLowerCase();
  return markets.filter(asset => (filter === 'all' || asset.category === filter) && `${asset.name} ${asset.ticker}`.toLowerCase().includes(term)).sort((a, b) => {
    const left = a[key], right = b[key];
    const order = typeof left === 'string' && typeof right === 'string' ? left.localeCompare(right) : Number(left) - Number(right);
    return direction === 'asc' ? order : -order;
  });
}
