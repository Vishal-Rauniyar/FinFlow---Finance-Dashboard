/**
 * Application-wide constants.
 */

export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const EXPENSE_CATEGORIES = [
  'Housing', 'Food', 'Transport', 'Entertainment',
  'Health', 'Shopping', 'Utilities',
]

export const INCOME_CATEGORIES = ['Salary', 'Freelance', 'Investment']

export const ALL_CATEGORIES = [...EXPENSE_CATEGORIES, ...INCOME_CATEGORIES]

/** Category → colour mapping */
export const CAT_COLORS = {
  Housing:       '#7c5cfc',
  Food:          '#2dd4bf',
  Transport:     '#fbbf24',
  Entertainment: '#f472b6',
  Health:        '#60a5fa',
  Shopping:      '#fb923c',
  Utilities:     '#a78bfa',
  Salary:        '#34d399',
  Freelance:     '#6ee7b7',
  Investment:    '#93c5fd',
}

export const ROLES = {
  ADMIN: 'admin',
  VIEWER: 'viewer',
}

export const SORT_OPTIONS = [
  { value: 'date-desc',   label: 'Newest first' },
  { value: 'date-asc',    label: 'Oldest first' },
  { value: 'amount-desc', label: 'Amount ↓' },
  { value: 'amount-asc',  label: 'Amount ↑' },
]
