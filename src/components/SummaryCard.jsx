/**
 * SummaryCard — top-level metric card shown on the Dashboard.
 * Displays a label, a large monospaced value, and an optional sub-text.
 */

const MONO = { fontFamily: "'DM Mono', monospace" }

export default function SummaryCard({ label, value, sub, color, theme: T }) {
  return (
    <div
      className="card-hover"
      style={{
        background: T.card,
        border: `1px solid ${T.border}`,
        borderRadius: 12,
        padding: '18px 22px',
        flex: 1,
        minWidth: 148,
      }}
    >
      <p
        style={{
          fontSize: 10,
          fontWeight: 600,
          color: T.muted,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: 10,
        }}
      >
        {label}
      </p>

      <p
        style={{
          ...MONO,
          fontSize: 24,
          fontWeight: 700,
          color: color || T.text,
          letterSpacing: '-0.5px',
        }}
      >
        {value}
      </p>

      {sub && (
        <p style={{ fontSize: 11, color: T.dim, marginTop: 5 }}>{sub}</p>
      )}
    </div>
  )
}
