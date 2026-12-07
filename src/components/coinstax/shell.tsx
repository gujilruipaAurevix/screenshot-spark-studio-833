import { createContext, useContext, useState, type ReactNode } from 'react';
import { Sidebar } from './sidebar';
const SearchContext = createContext('');
export const useAssetSearch = () => useContext(SearchContext);
export function CoinstaxShell({children}: {children: ReactNode}) {
 const [query,setQuery] = useState('');
 const [collapsed,setCollapsed] = useState(false);
 return <SearchContext value={query}><div className="app-stage"><div className={`app-frame ${collapsed ? 'collapsed' : ''}`}><Sidebar query={query} onQueryChange={setQuery} collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)}/><main className="main-panel">{children}</main></div></div></SearchContext>;
}
