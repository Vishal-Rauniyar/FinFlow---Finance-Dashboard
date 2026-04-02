import Icon from './Icon'
import { fmt, fmtDate } from '../utils/formatters'
import { ALL_CATEGORIES, CAT_COLORS, SORT_OPTIONS } from '../constants'

const MONO = { fontFamily: "'DM Mono', monospace" }

const RESPONSIVE_CSS = `
  .filter-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }
  .filter-search {
    grid-column: 1 / -1;
  }
  .filter-add-row {
    grid-column: 1 / -1;
    display: flex;
    justify-content: flex-end;
    margin-top: 2px;
  }
  @media (min-width: 640px) {
    .filter-grid {
      grid-template-columns: 2fr 1fr 1fr 1fr auto;
      align-items: flex-end;
    }
    .filter-search {
      grid-column: auto;
    }
    .filter-add-row {
      grid-column: auto;
      margin-top: 18px;
      align-items: flex-end;
    }
  }
`

export default function Transactions({
  txns,
  filtered,
  search, setSearch,
  filterType, setFilterType,
  filterCat, setFilterCat,
  sortBy, setSortBy,
  role,
  onAdd, onEdit, onDelete,
  theme: T,
}) {
  const S = {
    card: {
      background: T.card,
      border: `1px solid ${T.border}`,
      borderRadius: 12,
      padding: '18px 22px',
    },
    input: {
      background: T.inputBg,
      border: `1px solid ${T.border}`,
      borderRadius: 8,
      padding: '8px 13px',
      color: T.text,
      fontSize: 13,
      width: '100%',
    },
    select: {
      background: T.inputBg,
      border: `1px solid ${T.border}`,
      borderRadius: 8,
      padding: '8px 13px',
      color: T.text,
      fontSize: 13,
      cursor: 'pointer',
      width: '100%',
    },
    label: {
      fontSize: 11,
      fontWeight: 600,
      color: T.muted,
      textTransform: 'uppercase',
      letterSpacing: '0.08em',
      marginBottom: 5,
      display: 'block',
    },
    btnP: {
      background: T.accent,
      color: '#fff',
      borderRadius: 8,
      padding: '8px 18px',
      fontSize: 13,
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
      whiteSpace: 'nowrap',
    },
    btnG: {
      background: 'transparent',
      border: `1px solid ${T.border}`,
      borderRadius: 8,
      padding: '4px 7px',
      fontSize: 13,
      color: T.muted,
      display: 'flex',
      alignItems: 'center',
      gap: 6,
    },
  }

  return (
    <div>
      <style>{RESPONSIVE_CSS}</style>

      {/* Filter bar */}
      <div className="card-hover" style={{ ...S.card, marginBottom: 16 }}>
        <div className="filter-grid">

          {/* Search — full width on mobile */}
          <div className="filter-search">
            <label style={S.label}>Search</label>
            <div style={{ position: 'relative' }}>
              <div style={{ position: 'absolute', left: 9, top: '50%', transform: 'translateY(-50%)' }}>
                <Icon name="search" size={14} color={T.dim} />
              </div>
              <input
                style={{ ...S.input, paddingLeft: 30 }}
                placeholder="Search transactions…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* Type */}
          <div>
            <label style={S.label}>Type</label>
            <select style={S.select} value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label style={S.label}>Category</label>
            <select style={S.select} value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
              <option value="all">All categories</option>
              {ALL_CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label style={S.label}>Sort</label>
            <select style={S.select} value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Add — admin only */}
          {role === 'admin' && (
            <div className="filter-add-row">
              <button className="btn-primary" style={S.btnP} onClick={onAdd}>
                <Icon name="plus" size={14} color="#fff" /> Add
              </button>
            </div>
          )}

        </div>
      </div>

      {/* Result count */}
      <p style={{ fontSize: 12, color: T.dim, marginBottom: 10 }}>
        <strong style={{ color: T.text }}>{filtered.length}</strong> of {txns.length} transactions
      </p>

      {/* Table */}
      <div className="card-hover" style={{ ...S.card, padding: 0, overflow: 'hidden' }}>
        {filtered.length === 0 ? (
          <div style={{ padding: 48, textAlign: 'center', color: T.dim }}>
            <p style={{ fontSize: 15, fontWeight: 500, marginBottom: 6 }}>No transactions found</p>
            <p style={{ fontSize: 12 }}>Adjust your search or filters</p>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${T.border}` }}>
                  {['Date', 'Description', 'Category', 'Type', 'Amount', ''].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: '11px 18px',
                        textAlign: 'left',
                        fontWeight: 600,
                        fontSize: 10,
                        color: T.muted,
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map((t) => (
                  <tr key={t.id} className="txn-row" style={{ borderBottom: `1px solid ${T.border}33` }}>

                    <td style={{ padding: '11px 18px', color: T.dim, whiteSpace: 'nowrap', ...MONO, fontSize: 11 }}>
                      {fmtDate(t.date)}
                    </td>

                    <td style={{ padding: '11px 18px', fontWeight: 500, color: T.text }}>
                      {t.desc}
                    </td>

                    <td style={{ padding: '11px 18px' }}>
                      <span style={{
                        background: (CAT_COLORS[t.category] || '#7c5cfc') + '22',
                        color: CAT_COLORS[t.category] || '#7c5cfc',
                        padding: '2px 9px',
                        borderRadius: 20,
                        fontSize: 10,
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}>
                        {t.category}
                      </span>
                    </td>

                    <td style={{ padding: '11px 18px' }}>
                      <span style={{
                        background: t.type === 'income' ? T.incomeD : T.expenseD,
                        color: t.type === 'income' ? T.income : T.expense,
                        padding: '2px 9px',
                        borderRadius: 20,
                        fontSize: 10,
                        fontWeight: 600,
                        whiteSpace: 'nowrap',
                      }}>
                        {t.type.charAt(0).toUpperCase() + t.type.slice(1)}
                      </span>
                    </td>

                    <td style={{
                      padding: '11px 18px',
                      ...MONO,
                      fontWeight: 500,
                      color: t.type === 'income' ? T.income : T.expense,
                      whiteSpace: 'nowrap',
                    }}>
                      {t.type === 'income' ? '+' : '-'}{fmt(t.amount)}
                    </td>

                    <td style={{ padding: '11px 18px' }}>
                      {role === 'admin' && (
                        <div style={{ display: 'flex', gap: 5 }}>
                          <button className="btn-ghost" style={S.btnG} onClick={() => onEdit(t)} title="Edit">
                            <Icon name="edit" size={13} color={T.muted} />
                          </button>
                          <button className="btn-ghost" style={S.btnG} onClick={() => onDelete(t.id)} title="Delete">
                            <Icon name="trash" size={13} color={T.expense} />
                          </button>
                        </div>
                      )}
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}