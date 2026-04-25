import { TICKER_ITEMS } from '../data/portfolio'

export default function Ticker() {
  // Duplicate items so the loop is seamless
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div
      className="overflow-hidden py-4"
      style={{
        borderTop: '1px solid rgba(255,255,255,0.08)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        background: '#111110',
      }}
    >
      <div className="flex gap-12 whitespace-nowrap animate-ticker">
        {items.map((item, i) => (
          <span
            key={i}
            className="ticker-dot font-mono text-xs uppercase tracking-widest flex items-center gap-6 shrink-0 text-muted"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}