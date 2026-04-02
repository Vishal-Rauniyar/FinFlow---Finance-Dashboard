import { useState, useMemo } from 'react'
import { DARK, LIGHT } from './theme'
import { SEED_TRANSACTIONS } from './data/mockData'
import { CAT_COLORS, MONTHS, ROLES } from './constants'
import { sumByType, todayISO } from './utils/formatters'

import Icon from './components/Icon'
import Dashboard from './components/Dashboard'
import Transactions from './components/Transactions'
import Insights from './components/Insights'
import Modal from './components/Modal'

// Auto-incrementing ID for newly added transactions
let nextId = 1000

const EMPTY_FORM = {
  date: '',
  desc: '',
  category: 'Food',
  type: 'expense',
  amount: '',
}

export default function App() {
  /* ─── Theme & Role ─────────────────────── */
  const [dark, setDark] = useState(true)
  const [role, setRole] = useState(ROLES.ADMIN)

  /* ─── Navigation ────────────────────────── */
  const [view, setView] = useState('dashboard')
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  /* ─── Transactions state ────────────────── */
  const [txns, setTxns] = useState(SEED_TRANSACTIONS)

  /* ─── Filter / sort state ───────────────── */
  const [search, setSearch]         = useState('')
  const [filterType, setFilterType] = useState('all')
  const [filterCat, setFilterCat]   = useState('all')
  const [sortBy, setSortBy]         = useState('date-desc')

  /* ─── Modal state ───────────────────────── */
  const [showModal, setShowModal]   = useState(false)
  const [editTarget, setEditTarget] = useState(null) // id of txn being edited
  const [form, setForm]             = useState(EMPTY_FORM)

  /* ─── Derived theme ─────────────────────── */
  const T = dark ? DARK : LIGHT

  /** Overall income / expense / balance summary */
  const summary = useMemo(() => {
    const income  = sumByType(txns, 'income')
    const expense = sumByType(txns, 'expense')
    const balance = income - expense
    return {
      income,
      expense,
      balance,
      savingsRate:  income > 0 ? ((balance / income) * 100).toFixed(1) : '0.0',
      incomeCount:  txns.filter((t) => t.type === 'income').length,
      expenseCount: txns.filter((t) => t.type === 'expense').length,
    }
  }, [txns])

  /** Monthly aggregated data for charts */
  const monthlyData = useMemo(() => {
    const map = {}
    txns.forEach((t) => {
      const d   = new Date(t.date)
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`
      if (!map[key]) map[key] = { month: MONTHS[d.getMonth()], income: 0, expense: 0 }
      if (t.type === 'income') map[key].income  += t.amount
      else                     map[key].expense += t.amount
    })
    return Object.entries(map)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, v]) => ({ ...v, savings: v.income - v.expense }))
  }, [txns])

  /** Expense totals per category, sorted descending */
  const catData = useMemo(() => {
    const map = {}
    txns.filter((t) => t.type === 'expense').forEach((t) => {
      map[t.category] = (map[t.category] || 0) + t.amount
    })
    return Object.entries(map)
      .sort(([, a], [, b]) => b - a)
      .map(([name, value]) => ({ name, value, color: CAT_COLORS[name] || '#7c5cfc' }))
  }, [txns])

  /** Insight metrics derived from monthly + category data */
  const insights = useMemo(() => {
    const topCat     = catData[0]
    const last       = monthlyData[monthlyData.length - 1]
    const prev       = monthlyData[monthlyData.length - 2]
    const expChange  = prev && prev.expense > 0
      ? (((last?.expense || 0) - prev.expense) / prev.expense * 100).toFixed(1)
      : null
    const avgExpense = monthlyData.length
      ? Math.round(monthlyData.reduce((s, m) => s + m.expense, 0) / monthlyData.length)
      : 0
    const avgSavings = monthlyData.length
      ? Math.round(monthlyData.reduce((s, m) => s + m.savings, 0) / monthlyData.length)
      : 0
    return { topCat, expChange, avgExpense, avgSavings, last, prev }
  }, [catData, monthlyData])

  /** Filtered + sorted transactions list */
  const filtered = useMemo(() => {
    let list = [...txns]

    if (search)
      list = list.filter((t) =>
        t.desc.toLowerCase().includes(search.toLowerCase()) ||
        t.category.toLowerCase().includes(search.toLowerCase())
      )

    if (filterType !== 'all') list = list.filter((t) => t.type === filterType)
    if (filterCat  !== 'all') list = list.filter((t) => t.category === filterCat)

    const [field, dir] = sortBy.split('-')
    list.sort((a, b) => {
      if (field === 'date')   return dir === 'asc' ? new Date(a.date) - new Date(b.date) : new Date(b.date) - new Date(a.date)
      if (field === 'amount') return dir === 'asc' ? a.amount - b.amount : b.amount - a.amount
      return 0
    })
    return list
  }, [txns, search, filterType, filterCat, sortBy])

  /* CRUD HANDLERS */

  const openAdd = () => {
    setForm({ ...EMPTY_FORM, date: todayISO() })
    setEditTarget(null)
    setShowModal(true)
  }

  const openEdit = (t) => {
    setForm({ ...t, amount: String(t.amount) })
    setEditTarget(t.id)
    setShowModal(true)
  }

  const handleSave = () => {
    if (!form.date || !form.desc.trim() || !form.amount) return
    if (editTarget) {
      setTxns((prev) =>
        prev.map((t) =>
          t.id === editTarget ? { ...form, id: editTarget, amount: Number(form.amount) } : t
        )
      )
    } else {
      setTxns((prev) => [{ ...form, id: ++nextId, amount: Number(form.amount) }, ...prev])
    }
    setShowModal(false)
  }

  const handleDelete = (id) => setTxns((prev) => prev.filter((t) => t.id !== id))

  /* STYLES */
  const S = {
    root: {
      display: 'flex',
      minHeight: '100vh',
      background: T.bg,
      color: T.text,
    },
    sidebar: {
      width: 210,
      minHeight: '100vh',
      background: T.sidebar,
      borderRight: `1px solid ${T.border}`,
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 0',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      height: '100vh',
      overflowY: 'auto',
    },
    main: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minWidth: 0,
      maxHeight: '100vh',
      overflowY: 'auto',
    },
    header: {
      padding: '14px 24px',
      borderBottom: `1px solid ${T.border}`,
      background: T.sidebar,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 12,
      flexWrap: 'wrap',
      position: 'sticky',
      top: 0,
      zIndex: 10,
    },
    content: {
      flex: 1,
      padding: '22px 24px',
      maxWidth: 1200,
      width: '100%',
      margin: '0 auto',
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
      gap: 6,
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
      gap: 6,
    },
  }

  /* Nav item */
  const NavItem = ({ id, icon, label }) => {
    const active = view === id
    return (
      <button
        className="nav-item"
        onClick={() => { setView(id); setMobileNavOpen(false) }}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '9px 18px',
          margin: '1px 8px',
          borderRadius: 8,
          background: active ? T.accentDim : 'transparent',
          color: active ? T.accent : T.muted,
          fontWeight: active ? 600 : 400,
          fontSize: 13,
          width: 'calc(100% - 16px)',
          textAlign: 'left',
        }}
      >
        <Icon name={icon} size={16} color={active ? T.accent : T.muted} />
        {label}
      </button>
    )
  }

  /* RENDER */
  return (
    <div style={S.root}>
      {/* ── Sidebar — hidden on mobile via .sidebar-desktop CSS class ── */}
      <aside className="sidebar-desktop" style={S.sidebar}>
        {/* Logo */}
        <div style={{ padding: '0 18px 20px', borderBottom: `1px solid ${T.border}`, marginBottom: 4 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: T.accent,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ color: '#fff', fontSize: 13, fontWeight: 800 }}>F</span>
            </div>
            <span style={{ fontSize: 15, fontWeight: 700, color: T.text }}>FinFlow</span>
          </div>
        </div>

        {/* Navigation */}
        <nav style={{ flex: 1, paddingTop: 10 }}>
          <NavItem id="dashboard"    icon="dashboard"    label="Dashboard"    />
          <NavItem id="transactions" icon="transactions" label="Transactions"  />
          <NavItem id="insights"     icon="insights"     label="Insights"      />
        </nav>

        {/* Role badge */}
        <div style={{ padding: '14px 18px', borderTop: `1px solid ${T.border}` }}>
          <div style={{ background: T.accentDim, borderRadius: 8, padding: '9px 11px' }}>
            <p style={{ fontSize: 9, fontWeight: 600, color: T.accent, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 2 }}>
              Active Role
            </p>
            <p style={{ fontSize: 12, fontWeight: 600, color: T.text, textTransform: 'capitalize' }}>{role}</p>
            <p style={{ fontSize: 10, color: T.dim, marginTop: 1 }}>
              {role === ROLES.ADMIN ? 'Full access' : 'Read only'}
            </p>
          </div>
        </div>
      </aside>

      {/* Main area */}
      <main style={S.main}>
        {/* Header */}
        <header className="page-header" style={S.header}>
          {/* Hamburger — visible only on mobile via CSS */}
          <button
            className="mobile-menu-btn btn-ghost"
            style={{ ...S.btnG, padding: '6px 8px' }}
            onClick={() => setMobileNavOpen((o) => !o)}
            aria-label="Toggle navigation"
          >
            <Icon name="menu" size={17} color={T.muted} />
          </button>

          <div>
            <h1 style={{ fontSize: 17, fontWeight: 700, color: T.text, lineHeight: 1.2 }}>
              {view === 'dashboard' ? 'Dashboard' : view === 'transactions' ? 'Transactions' : 'Insights'}
            </h1>
            <p style={{ fontSize: 11, color: T.dim, marginTop: 1 }}>
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginLeft: 'auto', flexWrap: 'wrap' }}>
            {/* Role switcher */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 7,
              background: T.surface, border: `1px solid ${T.border}`,
              borderRadius: 8, padding: '5px 9px',
            }}>
              <Icon name="role" size={13} color={T.muted} />
              <select
                style={{ background: 'transparent', border: 'none', color: T.text, fontSize: 12, fontWeight: 500, cursor: 'pointer' }}
                value={role}
                onChange={(e) => setRole(e.target.value)}
                aria-label="Switch role"
              >
                <option value={ROLES.ADMIN}>Admin</option>
                <option value={ROLES.VIEWER}>Viewer</option>
              </select>
            </div>

            {/* Dark / light toggle */}
            <button
              className="btn-ghost"
              style={S.btnG}
              onClick={() => setDark(!dark)}
              aria-label="Toggle theme"
            >
              <Icon name={dark ? 'sun' : 'moon'} size={14} color={T.muted} />
              <span style={{ fontSize: 12 }}>{dark ? 'Light' : 'Dark'}</span>
            </button>

            {/* Add shortcut in header when on transactions tab */}
            {role === ROLES.ADMIN && view === 'transactions' && (
              <button className="btn-primary" style={S.btnP} onClick={openAdd}>
                <Icon name="plus" size={14} color="#fff" /> New
              </button>
            )}
          </div>
        </header>

        {/* Mobile nav dropdown — shown when hamburger is pressed */}
        <div
          className={`mobile-nav${mobileNavOpen ? ' open' : ''}`}
          style={{ background: T.sidebar, borderBottom: `1px solid ${T.border}` }}
        >
          <NavItem id="dashboard"    icon="dashboard"    label="Dashboard"    />
          <NavItem id="transactions" icon="transactions" label="Transactions"  />
          <NavItem id="insights"     icon="insights"     label="Insights"      />
        </div>

        {/* Page content */}
        <div className="page-content" style={S.content}>
          {view === 'dashboard' && (
            <Dashboard
              summary={summary}
              monthlyData={monthlyData}
              catData={catData}
              txns={txns}
              onViewAll={() => setView('transactions')}
              theme={T}
            />
          )}

          {view === 'transactions' && (
            <Transactions
              txns={txns}
              filtered={filtered}
              search={search}           setSearch={setSearch}
              filterType={filterType}   setFilterType={setFilterType}
              filterCat={filterCat}     setFilterCat={setFilterCat}
              sortBy={sortBy}           setSortBy={setSortBy}
              role={role}
              onAdd={openAdd}
              onEdit={openEdit}
              onDelete={handleDelete}
              theme={T}
            />
          )}

          {view === 'insights' && (
            <Insights
              insights={insights}
              monthlyData={monthlyData}
              catData={catData}
              summary={summary}
              theme={T}
            />
          )}
        </div>
      </main>

      {/* Add / Edit modal — admin only */}
      {showModal && role === ROLES.ADMIN && (
        <Modal
          form={form}
          setForm={setForm}
          editTarget={editTarget}
          onSave={handleSave}
          onClose={() => setShowModal(false)}
          theme={T}
        />
      )}
    </div>
  )
}
