import { Search } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Input } from '@/components/ui/input';
export function SearchInput({ query, onChange }: { query: string; onChange: (value: string) => void }) {
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const focus = (event: KeyboardEvent) => { if(event.key === '/' && !(event.target instanceof HTMLInputElement) && !(event.target instanceof HTMLTextAreaElement)) { event.preventDefault(); ref.current?.focus(); } };
    window.addEventListener('keydown', focus); return () => window.removeEventListener('keydown', focus);
  }, []);
  return <div className="search-wrap"><Search/><Input ref={ref} aria-label="Search assets" placeholder="Search" value={query} onChange={e => onChange(e.target.value)}/><kbd>/</kbd></div>;
}
