export function CoinIcon({ icon }: { icon: string }) {
  return <span className="coin-icon" aria-hidden="true"><img src={icon} alt="" loading="lazy" width="23" height="23"/></span>;
}
