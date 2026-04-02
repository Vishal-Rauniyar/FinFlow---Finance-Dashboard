/**
 * Mock transaction data — 6 months of realistic Indian financial activity.
 *
 * Shape: { id, date (YYYY-MM-DD), desc, category, type, amount (INR) }
 */
export const SEED_TRANSACTIONS = [
  // ── March 2025 ──────────────────────────────────────────────────────────
  { id: 1,  date: '2025-03-01', desc: 'Monthly Salary',         category: 'Salary',        type: 'income',  amount: 95000 },
  { id: 2,  date: '2025-03-05', desc: 'Rent Payment',           category: 'Housing',       type: 'expense', amount: 28000 },
  { id: 3,  date: '2025-03-08', desc: 'Grocery Shopping',       category: 'Food',          type: 'expense', amount: 4200  },
  { id: 4,  date: '2025-03-10', desc: 'Delhi Metro Card',       category: 'Transport',     type: 'expense', amount: 1500  },
  { id: 5,  date: '2025-03-12', desc: 'Freelance — UI Project', category: 'Freelance',     type: 'income',  amount: 24000 },
  { id: 6,  date: '2025-03-15', desc: 'Netflix & Spotify',      category: 'Entertainment', type: 'expense', amount: 899   },
  { id: 7,  date: '2025-03-18', desc: 'Fortis Hospital',        category: 'Health',        type: 'expense', amount: 2200  },
  { id: 8,  date: '2025-03-20', desc: 'Amazon Order',           category: 'Shopping',      type: 'expense', amount: 3800  },
  { id: 9,  date: '2025-03-22', desc: 'Electricity Bill',       category: 'Utilities',     type: 'expense', amount: 2600  },
  { id: 10, date: '2025-03-25', desc: 'Rapido & Ola',           category: 'Transport',     type: 'expense', amount: 950   },
  { id: 11, date: '2025-03-28', desc: 'SIP — Nifty 50',         category: 'Investment',    type: 'income',  amount: 10000 },

  // ── February 2025 ───────────────────────────────────────────────────────
  { id: 12, date: '2025-02-01', desc: 'Monthly Salary',          category: 'Salary',        type: 'income',  amount: 95000 },
  { id: 13, date: '2025-02-05', desc: 'Rent Payment',            category: 'Housing',       type: 'expense', amount: 28000 },
  { id: 14, date: '2025-02-08', desc: 'Grocery Shopping',        category: 'Food',          type: 'expense', amount: 3900  },
  { id: 15, date: '2025-02-10', desc: 'Delhi Metro Card',        category: 'Transport',     type: 'expense', amount: 1500  },
  { id: 16, date: '2025-02-14', desc: 'Valentine Dinner',        category: 'Food',          type: 'expense', amount: 3200  },
  { id: 17, date: '2025-02-18', desc: 'Netflix & Spotify',       category: 'Entertainment', type: 'expense', amount: 899   },
  { id: 18, date: '2025-02-20', desc: 'Electricity Bill',        category: 'Utilities',     type: 'expense', amount: 3100  },
  { id: 19, date: '2025-02-22', desc: 'Freelance — React App',   category: 'Freelance',     type: 'income',  amount: 18000 },
  { id: 20, date: '2025-02-25', desc: 'Saket Mall',              category: 'Shopping',      type: 'expense', amount: 5600  },
  { id: 21, date: '2025-02-28', desc: 'SIP — Nifty 50',          category: 'Investment',    type: 'income',  amount: 10000 },

  // ── January 2025 ────────────────────────────────────────────────────────
  { id: 22, date: '2025-01-01', desc: 'Monthly Salary',          category: 'Salary',        type: 'income',  amount: 95000 },
  { id: 23, date: '2025-01-05', desc: 'Rent Payment',            category: 'Housing',       type: 'expense', amount: 28000 },
  { id: 24, date: '2025-01-08', desc: 'Grocery Shopping',        category: 'Food',          type: 'expense', amount: 4800  },
  { id: 25, date: '2025-01-12', desc: 'Delhi Metro Card',        category: 'Transport',     type: 'expense', amount: 1500  },
  { id: 26, date: '2025-01-15', desc: 'Cult.fit Membership',     category: 'Health',        type: 'expense', amount: 2000  },
  { id: 27, date: '2025-01-18', desc: 'Netflix & Spotify',       category: 'Entertainment', type: 'expense', amount: 899   },
  { id: 28, date: '2025-01-20', desc: 'Electricity Bill',        category: 'Utilities',     type: 'expense', amount: 3400  },
  { id: 29, date: '2025-01-22', desc: 'Rapido & Ola',            category: 'Transport',     type: 'expense', amount: 1300  },
  { id: 30, date: '2025-01-25', desc: 'Myntra Haul',             category: 'Shopping',      type: 'expense', amount: 4400  },
  { id: 31, date: '2025-01-28', desc: 'SIP — Nifty 50',          category: 'Investment',    type: 'income',  amount: 10000 },

  // ── December 2024 ───────────────────────────────────────────────────────
  { id: 32, date: '2024-12-01', desc: 'Monthly Salary',          category: 'Salary',        type: 'income',  amount: 95000 },
  { id: 33, date: '2024-12-05', desc: 'Rent Payment',            category: 'Housing',       type: 'expense', amount: 28000 },
  { id: 34, date: '2024-12-10', desc: 'Christmas Shopping',      category: 'Shopping',      type: 'expense', amount: 8500  },
  { id: 35, date: '2024-12-12', desc: 'Grocery Shopping',        category: 'Food',          type: 'expense', amount: 5200  },
  { id: 36, date: '2024-12-15', desc: 'Freelance — Dashboard',   category: 'Freelance',     type: 'income',  amount: 32000 },
  { id: 37, date: '2024-12-18', desc: 'Netflix & Spotify',       category: 'Entertainment', type: 'expense', amount: 899   },
  { id: 38, date: '2024-12-20', desc: 'Electricity Bill',        category: 'Utilities',     type: 'expense', amount: 3800  },
  { id: 39, date: '2024-12-24', desc: 'Christmas Dinner',        category: 'Food',          type: 'expense', amount: 3500  },
  { id: 40, date: '2024-12-28', desc: 'Apollo Pharmacy',         category: 'Health',        type: 'expense', amount: 1800  },

  // ── November 2024 ───────────────────────────────────────────────────────
  { id: 41, date: '2024-11-01', desc: 'Monthly Salary',          category: 'Salary',        type: 'income',  amount: 95000 },
  { id: 42, date: '2024-11-05', desc: 'Rent Payment',            category: 'Housing',       type: 'expense', amount: 28000 },
  { id: 43, date: '2024-11-08', desc: 'Grocery Shopping',        category: 'Food',          type: 'expense', amount: 3800  },
  { id: 44, date: '2024-11-12', desc: 'Delhi Metro Card',        category: 'Transport',     type: 'expense', amount: 1500  },
  { id: 45, date: '2024-11-18', desc: 'Netflix & Spotify',       category: 'Entertainment', type: 'expense', amount: 899   },
  { id: 46, date: '2024-11-20', desc: 'Electricity Bill',        category: 'Utilities',     type: 'expense', amount: 2800  },
  { id: 47, date: '2024-11-25', desc: 'Flipkart Big Billion',    category: 'Shopping',      type: 'expense', amount: 6200  },
  { id: 48, date: '2024-11-28', desc: 'SIP — Nifty 50',          category: 'Investment',    type: 'income',  amount: 10000 },

  // ── October 2024 ────────────────────────────────────────────────────────
  { id: 49, date: '2024-10-01', desc: 'Monthly Salary',          category: 'Salary',        type: 'income',  amount: 95000 },
  { id: 50, date: '2024-10-05', desc: 'Rent Payment',            category: 'Housing',       type: 'expense', amount: 28000 },
  { id: 51, date: '2024-10-08', desc: 'Grocery Shopping',        category: 'Food',          type: 'expense', amount: 4100  },
  { id: 52, date: '2024-10-12', desc: 'Delhi Metro Card',        category: 'Transport',     type: 'expense', amount: 1500  },
  { id: 53, date: '2024-10-15', desc: 'Freelance — Branding',    category: 'Freelance',     type: 'income',  amount: 25000 },
  { id: 54, date: '2024-10-18', desc: 'Netflix & Spotify',       category: 'Entertainment', type: 'expense', amount: 899   },
  { id: 55, date: '2024-10-20', desc: 'Electricity Bill',        category: 'Utilities',     type: 'expense', amount: 2400  },
  { id: 56, date: '2024-10-25', desc: 'Diwali Shopping',         category: 'Shopping',      type: 'expense', amount: 9200  },
  { id: 57, date: '2024-10-28', desc: 'Diwali Dinner',           category: 'Food',          type: 'expense', amount: 2800  },
  { id: 58, date: '2024-10-30', desc: 'SIP — Nifty 50',          category: 'Investment',    type: 'income',  amount: 10000 },
]
