import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell,
} from 'recharts'
import SummaryCard from './SummaryCard'
import ChartTooltip from './ChartTooltip'
import { fmt, fmtShort, fmtDate } from '../utils/formatters'
import { CAT_COLORS } from '../constants'

const MONO = { fontFamily: "'DM Mono', monospace" }

export default function Dashboard({ summary, monthlyData, catData, txns, onViewAll, theme: T }) {
  const cardStyle = {
    background: T.card,
    border: `1px solid ${T.border}`,
    borderRadius: 12,
    padding: '18px 22px',
  }

  return (
    <div>
      {/* Summary cards */}
      <div className="summary-cards" style={{ display: 'flex', gap: 14, marginBottom: 20, flexWrap: 'wrap' }}>
        <SummaryCard label="Net Balance"   value={fmtShort(summary.balance)}  color={T.gold}    sub={`${summary.savingsRate}% savings rate`}  theme={T} />
        <SummaryCard label="Total Income"  value={fmtShort(summary.income)}   color={T.income}  sub={`${summary.incomeCount} transactions`}    theme={T} />
        <SummaryCard label="Total Expenses" value={fmtShort(summary.expense)} color={T.expense} sub={`${summary.expenseCount} transactions`}   theme={T} />
        <SummaryCard label="Savings Rate"  value={`${summary.savingsRate}%`}  color={T.accent}  sub="Across all months"                        theme={T} />
      </div>

      {/* Charts row */}
      <div
        className="charts-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0,1fr) 320px',
          gap: 18,
          marginBottom: 20,
        }}
      >
        {/* Line chart — monthly trends */}
        <div className="card-hover" style={cardStyle}>
          <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 18, color: T.text }}>
            Monthly Trends
          </p>
          <ResponsiveContainer width="100%" height={210}>
            <LineChart data={monthlyData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={T.border} />
              <XAxis dataKey="month" tick={{ fill: T.dim, fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tickFormatter={fmtShort} tick={{ fill: T.dim, fontSize: 10 }} axisLine={false} tickLine={false} width={46} />
              <Tooltip content={<ChartTooltip theme={T} />} />
              <Line type="monotone" dataKey="income"  name="Income"  stroke={T.income}  strokeWidth={2}   dot={{ fill: T.income,  r: 3 }} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="expense" name="Expense" stroke={T.expense} strokeWidth={2}   dot={{ fill: T.expense, r: 3 }} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="savings" name="Savings" stroke={T.accent}  strokeWidth={2.5} strokeDasharray="5 3" dot={{ fill: T.accent, r: 3 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Donut — category breakdown */}
        <div className="card-hover" style={cardStyle}>
          <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10, color: T.text }}>
            Spending Breakdown
          </p>
          <ResponsiveContainer width="100%" height={155}>
            <PieChart>
              <Pie data={catData} cx="50%" cy="50%" innerRadius={38} outerRadius={62} paddingAngle={3} dataKey="value">
                {catData.map((e, i) => <Cell key={i} fill={e.color} />)}
              </Pie>
              <Tooltip
                formatter={(v) => fmtShort(v)}
                contentStyle={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 8, fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 4 }}>
            {catData.slice(0, 5).map((c) => (
              <div key={c.name} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ width: 7, height: 7, borderRadius: '50%', background: c.color, display: 'inline-block' }} />
                  <span style={{ color: T.muted }}>{c.name}</span>
                </span>
                <span style={{ ...MONO, color: T.text, fontWeight: 500 }}>{fmtShort(c.value)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent transactions */}
      <div className="card-hover" style={cardStyle}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <p style={{ fontSize: 14, fontWeight: 600, color: T.text }}>Recent Transactions</p>
          <button
            className="btn-ghost"
            style={{
              background: 'transparent',
              border: `1px solid ${T.accent}33`,
              borderRadius: 8,
              padding: '5px 10px',
              fontSize: 12,
              color: T.accent,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
            onClick={onViewAll}
          >
            View all
          </button>
        </div>

        {txns.slice(0, 7).map((t) => (
          <div
            key={t.id}
            className="txn-row"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '9px 0',
              borderBottom: `1px solid ${T.border}33`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div
                style={{
                  width: 32,
                  height: 32,
                  borderRadius: 9,
                  background: (CAT_COLORS[t.category] || '#7c5cfc') + '22',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 12,
                  fontWeight: 600,
                  color: CAT_COLORS[t.category] || '#7c5cfc',
                }}
              >
                {t.category.slice(0, 1)}
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 500, color: T.text }}>{t.desc}</p>
                <p style={{ fontSize: 10, color: T.dim }}>{fmtDate(t.date)} · {t.category}</p>
              </div>
            </div>
            <p style={{ ...MONO, fontWeight: 700, fontSize: 13, color: t.type === 'income' ? T.income : T.expense }}>
              {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
