import { useEffect, useState } from 'react';
import type { MarketStatus } from '@/lib/coinmarketcap.functions';

const fmt = (iso: string) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'UTC' }) + ' UTC';
const STORE = 'aurevix-cmc-last-success';

type Props = { pending: boolean; unreachable: boolean; status?: MarketStatus | undefined; lastSuccessAt: string | null; checkedAt: number };

export function MarketStatusPanel({ pending, unreachable, status, lastSuccessAt, checkedAt }: Props) {
  const [last, setLast] = useState<string | null>(null);
  useEffect(() => {
    if (lastSuccessAt) { setLast(lastSuccessAt); localStorage.setItem(STORE, lastSuccessAt); }
    else setLast((v) => v ?? localStorage.getItem(STORE));
  }, [lastSuccessAt, checkedAt]);
  const state = pending ? 'checking' : unreachable ? 'error' : status ?? 'error';
  const label = { checking: 'Checking…', connected: 'Connected', not_configured: 'Not configured', error: 'Connection error' }[state];
  return <section className="market-status" aria-label="Market data status" data-state={state}>
    <div><span className="market-status-dot" aria-hidden/> <strong>CoinMarketCap</strong> <span role="status">{label}</span></div>
    <div className="market-status-time">Last successful refresh: <time>{last ? fmt(last) : 'Never'}</time></div>
  </section>;
}
