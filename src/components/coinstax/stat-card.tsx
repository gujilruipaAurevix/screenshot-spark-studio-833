import type { LucideIcon } from 'lucide-react';
import type { Asset } from '@/data/markets';
import { CoinIcon } from './coin-icon';
import { ChangeBadge } from './change-badge';
export function StatCard({ label, icon: Icon, asset, featured = false, showChange = true }: { label: string; icon: LucideIcon; asset: Asset; featured?: boolean; showChange?: boolean }) {
 return <article className={`stat-card ${featured ? 'featured' : ''}`}><div className="stat-label"><Icon/><span>{label}</span></div><div className="stat-asset"><CoinIcon icon={asset.icon}/><span>{asset.name}</span><span className="ticker">{asset.ticker}</span>{showChange && <ChangeBadge change={asset.change}/>}</div></article>;
}
