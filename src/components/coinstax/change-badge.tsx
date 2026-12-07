export function ChangeBadge({ change }: { change: number }) {
  return <span className={`change-badge ${change < 0 ? 'negative' : ''}`}><span aria-hidden="true">{change < 0 ? '⌄' : '⌃'}</span>{Math.abs(change).toFixed(2)}%</span>;
}
