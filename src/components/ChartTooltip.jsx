import { fmtShort } from '../utils/formatters'

/**
 * Custom tooltip used by all Recharts charts for consistent theming.
 */
export default function ChartTooltip({ active, payload, label, theme: T }) {
  if (!active || !payload?.length) return null

  return (
    <div
      style={{
        background: T.card,
        border: `1px solid ${T.border}`,
        borderRadius: 8,
        padding: '9px 13px',
        fontSize: 12,
        boxShadow: '0 4px 16px rgba(0,0,0,0.25)',
      }}
    >
      <p style={{ fontWeight: 600, marginBottom: 5, color: T.text }}>{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color, marginBottom: 2 }}>
          {p.name}: {fmtShort(p.value)}
        </p>
      ))}
    </div>
  )
}
