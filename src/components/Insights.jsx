import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from 'recharts'
import ChartTooltip from './ChartTooltip'
import { fmt, fmtShort } from '../utils/formatters'
import { CAT_COLORS } from '../constants'

const MONO = { fontFamily: "'DM Mono', monospace" }

export default function Insights({ insights, monthlyData, catData, summary, theme: T }) {
  const cardStyle = {
    background: T.card,
    border: `1px solid ${T.border}`,
    borderRadius: 12,
    padding: '18px 22px',
  }

  const insightCards = [
    {
      label: 'Top Spending Category',
      value: insights.topCat?.name || '—',
      sub: insights.topCat ? fmt(insights.topCat.value) + ' total' : '',
      color: insights.topCat ? CAT_COLORS[insights.topCat.name] : T.muted,
    },
    {
      label: 'Avg Monthly Spend',
      value: fmtShort(insights.avgExpense),
      sub: 'Based on 6 months',
      color: T.expense,
    },
    {
      label: 'Avg Monthly Savings',
      value: fmtShort(insights.avgSavings),
      sub: 'Based on 6 months',
      color: T.income,
    },
    {
      label: 'Expense Change',
      value: insights.expChange
        ? `${insights.expChange > 0 ? '+' : ''}${insights.expChange}%`
        : '—',
      sub: `${insights.prev?.month || 'prev'} → ${insights.last?.month || 'curr'}`,
      color: insights.expChange > 0 ? T.expense : T.income,
    },
  ]

  return (
    <div>
      {/* Insight summary cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 14,
          marginBottom: 20,
        }}
      >
        {insightCards.map((c) => (
          <div className="card-hover" key={c.label} style={cardStyle}>
            <p style={{ fontSize: 10, fontWeight: 600, color: T.muted, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 9 }}>
              {c.label}
            </p>
            <p style={{ ...MONO, fontSize: 22, fontWeight: 700, color: c.color, marginBottom: 3 }}>
              {c.value}
            </p>
            <p style={{ fontSize: 11, color: T.dim }}>{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Monthly comparison bar chart */}
      <div className="card-hover" style={{ ...cardStyle, marginBottom: 18 }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 18, color: T.text }}>
          Income vs Expense by Month
        </p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={monthlyData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }} barSize={16}>
            <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
            <XAxis dataKey="month" tick={{ fill: T.dim, fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={fmtShort} tick={{ fill: T.dim, fontSize: 10 }} axisLine={false} tickLine={false} width={46} />
            <Tooltip content={<ChartTooltip theme={T} />} />
            <Legend wrapperStyle={{ fontSize: 11, color: T.muted }} />
            <Bar dataKey="income"  name="Income"  fill={T.income}  radius={[4, 4, 0, 0]} />
            <Bar dataKey="expense" name="Expense" fill={T.expense} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Category breakdown with progress bars */}
      <div className="card-hover" style={cardStyle}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 14, color: T.text }}>
          Category Breakdown
        </p>
        {catData.map((c) => {
          const pct = summary.expense > 0 ? Math.round((c.value / summary.expense) * 100) : 0
          return (
            <div key={c.name} style={{ marginBottom: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4, fontSize: 12 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.color, display: 'inline-block' }} />
                  <span style={{ color: T.text, fontWeight: 500 }}>{c.name}</span>
                </span>
                <span style={{ ...MONO, color: T.muted }}>
                  {fmt(c.value)} <span style={{ color: T.dim }}>({pct}%)</span>
                </span>
              </div>
              <div style={{ height: 3, background: T.border, borderRadius: 2 }}>
                <div
                  style={{
                    height: '100%',
                    width: `${pct}%`,
                    background: c.color,
                    borderRadius: 2,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
