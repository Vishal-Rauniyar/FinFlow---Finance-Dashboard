/**
 * Lightweight icon component using inline SVG paths.
 * All icons are 24×24 viewBox stroked paths — no external icon library needed.
 */

const PATHS = {
  dashboard:
    'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
  transactions:
    'M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18',
  insights:
    'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  plus:
    'M12 4v16m-8-8h16',
  search:
    'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z',
  edit:
    'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z',
  trash:
    'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16',
  close:
    'M6 18L18 6M6 6l12 12',
  sun:
    'M12 3v1m0 16v1M3 12h1m16 0h1m-2.636-7.364l-.707.707M5.343 18.657l-.707.707M18.657 18.657l-.707-.707M5.343 5.343l-.707-.707M12 7a5 5 0 100 10A5 5 0 0012 7z',
  moon:
    'M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z',
  role:
    'M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z',
  check:
    'M5 13l4 4L19 7',
  menu:
    'M4 6h16M4 12h16M4 18h16',
  arrowUp:
    'M5 15l7-7 7 7',
  arrowDown:
    'M19 9l-7 7-7-7',
}

export default function Icon({ name, size = 18, color = 'currentColor' }) {
  const d = PATHS[name]
  if (!d) return null

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  )
}
