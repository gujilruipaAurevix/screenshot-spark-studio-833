export function CoinIcon({ icon }: { icon: string }) {
  const glyphs: Record<string, string> = { bitcoin: '₿', dogecoin: 'Ð', tether: '₮', bnb: '◇', cardano: '⠿' };
  return <span className={`coin-icon coin-${icon}`} aria-hidden="true">{glyphs[icon] ?? <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    {icon === 'polygon' && <><path d="m3 9 4-2 4 2v5l-4 2-4-2zM13 5l4-2 4 2v5l-4 2-4-2z"/><path d="m10 10 4-2"/></>}
    {icon === 'ethereum' && <><path d="m12 2 6 10-6 4-6-4z"/><path d="m6 15 6 7 6-7-6 4zM12 2v14"/></>}
    {icon === 'xrp' && <><path d="m4 4 5 5a4 4 0 0 0 6 0l5-5M4 20l5-5a4 4 0 0 1 6 0l5 5"/></>}
    {icon === 'pyth' && <><path d="M8 20V9a5 5 0 1 1 5 5h-2M11 19V9a2 2 0 1 1 2 2"/></>}
    {icon === 'aptos' && <><path d="M6 4h12M3 8h18M2 12h9l2-2 2 2h7M4 16h11l2-2 2 2M7 20h10"/></>}
    {icon === 'stacks' && <><path d="m8 3 4 5 4-5M4 10h16M4 14h16M8 21l4-5 4 5"/></>}
    {icon === 'solana' && <><path d="m5 5 14 0-2 3H3zM5 10h14l2 3H7zM5 16h14l-2 3H3z"/></>}
  </svg>}</span>;
}
