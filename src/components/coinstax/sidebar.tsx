import { Link } from '@tanstack/react-router';
import { House, ChartCandlestick, ChartNoAxesCombined, ArrowLeftRight, Newspaper, Calculator, Settings, PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SearchInput } from './search-input';
import wordmark from '@/assets/aurevix-logo-clean.png.asset.json';
import mark from '@/assets/aurevix-symbol-clean.png.asset.json';
const navigation = [
  { label: 'Dashboard', to: '/dashboard', icon: House },
  { label: 'Portfolio', to: '/portfolio', icon: ChartCandlestick },
  { label: 'Markets', to: '/markets', icon: ChartNoAxesCombined },
  { label: 'Transactions', to: '/transactions', icon: ArrowLeftRight },
  { label: 'News', to: '/news', icon: Newspaper },
  { label: 'Calculator', to: '/calculator', icon: Calculator },
] as const;
export function Sidebar({ query, onQueryChange, onToggle, collapsed }: { query: string; onQueryChange: (value: string) => void; onToggle: () => void; collapsed: boolean }) {
  return <aside className="app-sidebar"><div className="brand-row"><Link to="/markets" className="brand" aria-label="Aurevix markets"><img className="brand-wordmark" src={wordmark.url} alt="Aurevix"/><img className="brand-symbol" src={mark.url} alt="" aria-hidden="true"/></Link><Button className="sidebar-toggle" variant="ghost" size="icon" aria-label="Toggle sidebar" aria-expanded={!collapsed} title="Toggle sidebar" onClick={onToggle}><PanelLeft/></Button></div><SearchInput query={query} onChange={onQueryChange}/><nav className="nav-list" aria-label="Main navigation">{navigation.map(item => <Link key={item.to} to={item.to} className="nav-link" title={item.label}><item.icon/><span className="nav-label">{item.label}</span></Link>)}</nav><Link to="/settings" className="nav-link settings-link" title="Settings"><Settings/><span className="nav-label">Settings</span></Link></aside>;
}
