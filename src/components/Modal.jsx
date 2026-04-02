import Icon from './Icon'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '../constants'

/**
 * Modal for adding a new transaction or editing an existing one.
 * Only rendered when role === 'admin'.
 */
export default function Modal({ form, setForm, editTarget, onSave, onClose, theme: T }) {
  const S = {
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
      padding: '8px 16px',
      fontSize: 13,
      fontWeight: 600,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      flex: 2,
    },
    btnG: {
      background: 'transparent',
      border: `1px solid ${T.border}`,
      borderRadius: 8,
      padding: '7px 12px',
      fontSize: 13,
      color: T.muted,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 6,
      flex: 1,
    },
  }

  const cats = form.type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES

  const handleTypeChange = (e) => {
    const type = e.target.value
    setForm({
      ...form,
      type,
      category: type === 'income' ? 'Salary' : 'Food',
    })
  }

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.65)',
        zIndex: 50,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        style={{
          background: T.card,
          border: `1px solid ${T.border}`,
          borderRadius: 16,
          width: '100%',
          maxWidth: 440,
          padding: 26,
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 22,
          }}
        >
          <h3 style={{ fontSize: 17, fontWeight: 700, color: T.text }}>
            {editTarget ? 'Edit Transaction' : 'Add Transaction'}
          </h3>
          <button className="btn-ghost" style={{ padding: '4px 7px' }} onClick={onClose}>
            <Icon name="close" size={15} color={T.muted} />
          </button>
        </div>

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div>
            <label style={S.label}>Date</label>
            <input
              type="date"
              style={S.input}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
          </div>

          <div>
            <label style={S.label}>Description</label>
            <input
              style={S.input}
              placeholder="e.g. Monthly Salary"
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div>
              <label style={S.label}>Type</label>
              <select style={S.select} value={form.type} onChange={handleTypeChange}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            <div>
              <label style={S.label}>Category</label>
              <select
                style={S.select}
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
              >
                {cats.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label style={S.label}>Amount (₹)</label>
            <input
              style={S.input}
              type="number"
              placeholder="25000"
              min="1"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button className="btn-ghost" style={S.btnG} onClick={onClose}>
              Cancel
            </button>
            <button className="btn-primary" style={S.btnP} onClick={onSave}>
              <Icon name="check" size={14} color="#fff" />
              {editTarget ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
