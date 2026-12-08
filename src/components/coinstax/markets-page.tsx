import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { CloudOff, LoaderCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { getMarketAssets } from '@/lib/coinmarketcap.functions';
import { selectAssets, type AssetFilter, type SortKey } from '@/data/markets';
import { FilterTabs } from './filter-tabs';
import { AssetsTable } from './assets-table';
import { useAssetSearch } from './shell';
import { MarketStatusPanel } from './market-status-panel';

export function MarketsPage() {
  const query = useAssetSearch();
  const getMarkets = useServerFn(getMarketAssets);
  const markets = useQuery({
    queryKey: ['coinmarketcap-markets'],
    queryFn: () => getMarkets(),
    staleTime: 60_000,
    refetchInterval: 60_000,
    retry: false,
  });
  const [filter, setFilter] = useState<AssetFilter>('all');
  const [sortKey, setSortKey] = useState<SortKey>('rank');
  const [direction, setDirection] = useState<'asc' | 'desc'>('asc');
  const onSort = (key: SortKey) => {
    setDirection(sortKey === key && direction === 'asc' ? 'desc' : 'asc');
    setSortKey(key);
  };
  const assets = useMemo(
    () => selectAssets(markets.data?.assets ?? [], query, filter, sortKey, direction),
    [markets.data?.assets, query, filter, sortKey, direction],
  );
  const error = markets.isError ? 'Market data is temporarily unavailable. Please try again.' : markets.data?.error;

  return <>
    <header className="page-header"><h1>Markets</h1></header>
    <div className="markets-body">
      <MarketStatusPanel pending={markets.isPending} unreachable={markets.isError} status={markets.data?.status} lastSuccessAt={markets.data?.lastSuccessAt ?? null} checkedAt={markets.dataUpdatedAt}/>
      <FilterTabs value={filter} onChange={setFilter}/>
      {markets.isPending ? <div className="empty-state" role="status"><LoaderCircle className="animate-spin motion-reduce:animate-none"/><h2>Loading live market data</h2></div>
        : error ? <div className="empty-state" role="alert"><CloudOff/><h2>Market data unavailable</h2><p>{error}</p><Button variant="outline" onClick={() => void markets.refetch()}>Try again</Button></div>
        : <>
          <AssetsTable assets={assets} sortKey={sortKey} direction={direction} onSort={onSort}/>
          {markets.data?.updatedAt && <p className="market-attribution">Data by CoinMarketCap · Updated {new Date(markets.data.updatedAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' })} UTC</p>}
        </>}
    </div>
  </>;
}
