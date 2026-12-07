import { Button } from '@/components/ui/button';
import type { AssetFilter } from '@/data/markets';
const tabs = [{value:'all',label:'All assets'}, {value:'crypto',label:'Cryptocurrencies'}, {value:'nft',label:'NFTs'}] as const;
export function FilterTabs({ value, onChange }: { value: AssetFilter; onChange: (value: AssetFilter) => void }) {
 return <div className="filter-tabs" role="tablist" aria-label="Asset type">{tabs.map(tab => <Button key={tab.value} variant="ghost" role="tab" aria-selected={value === tab.value} onClick={() => onChange(tab.value)}>{tab.label}</Button>)}</div>;
}
