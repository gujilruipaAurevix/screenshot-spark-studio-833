import { ArrowDown, ArrowUp, SearchX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Asset, SortKey } from '@/data/markets';
import { CoinIcon } from './coin-icon';
import { ChangeBadge } from './change-badge';

const columns: { key: SortKey; label: string; className?: string }[] = [
  { key: 'rank', label: '#' },
  { key: 'name', label: 'Assets' },
  { key: 'price', label: 'Price' },
  { key: 'change', label: 'Change % (24h)' },
  { key: 'volume', label: 'Volume (24h)', className: 'volume-column' },
  { key: 'marketCap', label: 'Market cap', className: 'extra-column' },
  { key: 'change7d', label: 'Change % (7d)', className: 'extra-column' },
];
const money = (value: number) => `$${value.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;

export function AssetsTable({ assets, sortKey, direction, onSort }: { assets: Asset[]; sortKey: SortKey; direction: 'asc' | 'desc'; onSort: (key: SortKey) => void }) {
  return <div className="table-scroll">
    <table className="assets-table" aria-label="Crypto markets">
      <thead><tr>{columns.map(column => <th key={column.key} className={column.className} aria-sort={sortKey === column.key ? (direction === 'asc' ? 'ascending' : 'descending') : 'none'}><Button variant="ghost" className="sort-button" onClick={() => onSort(column.key)}>{column.label}{sortKey === column.key && column.key !== 'rank' && (direction === 'asc' ? <ArrowUp/> : <ArrowDown/>)}</Button></th>)}</tr></thead>
      <tbody>{assets.map(asset => <tr key={asset.id}>
        <td>{asset.rank}</td>
        <td><div className="asset-name"><CoinIcon icon={asset.icon}/><span>{asset.name}</span><span className="ticker">{asset.ticker}</span></div></td>
        <td>{asset.displayPrice}</td>
        <td><ChangeBadge change={asset.change}/></td>
        <td className="volume-column">{money(asset.volume)}</td>
        <td className="extra-column">{money(asset.marketCap)}</td>
        <td className="extra-column"><ChangeBadge change={asset.change7d}/></td>
      </tr>)}</tbody>
    </table>
    {assets.length === 0 && <div className="empty-state"><SearchX/><h2>No matching assets</h2></div>}
  </div>;
}
