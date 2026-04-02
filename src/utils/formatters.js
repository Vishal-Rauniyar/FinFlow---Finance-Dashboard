/**
 * Utility functions for formatting values displayed in the UI.
 */

/**
 * Format a number as Indian Rupee with full precision.
 * e.g. 28000 → "₹28,000"
 */
export const fmt = (n) =>
  '₹' + Math.round(n).toLocaleString('en-IN')

/**
 * Format a number as a compact Indian Rupee value.
 * e.g. 150000 → "₹1.5L" | 28000 → "₹28k"
 */
export const fmtShort = (n) => {
  if (n >= 100_000) return '₹' + (n / 100_000).toFixed(1) + 'L'
  if (n >= 1_000)   return '₹' + (n / 1_000).toFixed(0) + 'k'
  return '₹' + n
}

/**
 * Format an ISO date string to a human-readable Indian date.
 * e.g. "2025-03-01" → "01 Mar 2025"
 */
export const fmtDate = (s) => {
  const d = new Date(s)
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

/**
 * Returns today's date as an ISO string (YYYY-MM-DD).
 */
export const todayISO = () => new Date().toISOString().slice(0, 10)

/**
 * Given an array of transactions, return the total for the given type.
 */
export const sumByType = (txns, type) =>
  txns.filter((t) => t.type === type).reduce((s, t) => s + t.amount, 0)
