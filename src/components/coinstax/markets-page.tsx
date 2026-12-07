import { useState } from 'react';
import { ArrowUpRight, Eye, Clock3 } from 'lucide-react';
import { markets, selectAssets, type AssetFilter, type SortKey } from '@/data/markets';
import { StatCard } from './stat-card';
import { FilterTabs } from './filter-tabs';
import { AssetsTable } from './assets-table';
import { useAssetSearch } from './shell';
export function MarketsPage() {
 const query = useAssetSearch();
 const [filter, setFilter] = useState<AssetFilter>('all');
 const [sortKey, setSortKey] = useState<SortKey>('rank');
 const [direction, setDirection] = useState<'asc'|'desc'>('asc');
 const bitcoin = markets.find(a => a.ticker === 'BTC'), tether = markets.find(a => a.ticker === 'USDT'), stacks = markets.find(a => a.ticker === 'STX');
 const onSort = (key: SortKey) => { setDirection(sortKey === key && direction === 'asc' ? 'desc' : 'asc'); setSortKey(key); };
 return <><header className="page-header"><h1>Markets</h1><p>The global crypto market cap is <strong>$2.56 T</strong>. The market cap has increased <strong>118.08%</strong> in the last year.</p></header><div className="markets-body"><div className="stats-grid">{bitcoin && <StatCard label="Top gainer (24h)" icon={ArrowUpRight} asset={bitcoin} featured/>}{tether && <StatCard label="Most visited (24h)" icon={Eye} asset={tether}/>} {stacks && <StatCard label="New listing (24h)" icon={Clock3} asset={stacks} showChange={false}/>}</div><FilterTabs value={filter} onChange={setFilter}/><AssetsTable assets={selectAssets(query,filter,sortKey,direction)} sortKey={sortKey} direction={direction} onSort={onSort}/></div></>;
}
