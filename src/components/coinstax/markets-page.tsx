import { useState } from 'react';
import { selectAssets, type AssetFilter, type SortKey } from '@/data/markets';
import { FilterTabs } from './filter-tabs';
import { AssetsTable } from './assets-table';
import { useAssetSearch } from './shell';
export function MarketsPage() {
 const query = useAssetSearch();
 const [filter, setFilter] = useState<AssetFilter>('all');
 const [sortKey, setSortKey] = useState<SortKey>('rank');
 const [direction, setDirection] = useState<'asc'|'desc'>('asc');
 const onSort = (key: SortKey) => { setDirection(sortKey === key && direction === 'asc' ? 'desc' : 'asc'); setSortKey(key); };
 return <><header className="page-header"><h1>Markets</h1></header><div className="markets-body"><FilterTabs value={filter} onChange={setFilter}/><AssetsTable assets={selectAssets(query,filter,sortKey,direction)} sortKey={sortKey} direction={direction} onSort={onSort}/></div></>;
}
