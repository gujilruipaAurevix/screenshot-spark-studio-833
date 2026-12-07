export type Asset = { rank: number; name: string; ticker: string; icon: string; price: number; displayPrice: string; change: number; volume: number; marketCap: number; category: 'crypto' | 'nft' };
// Remains empty until a market API is connected.
export const markets: Asset[] = [];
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
