/** Icônes au trait (reprises de la maquette). */
const PATHS = {
  truck: (
    <>
      <path d="M2.5 6.5h11v9.5h-11z" />
      <path d="M13.5 9.5h4l3 3.2v3.3h-7" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="16.8" cy="17.5" r="1.8" />
    </>
  ),
  cadre: (
    <>
      <rect x="4" y="3.5" width="16" height="17" rx="1" />
      <rect x="7.5" y="7" width="9" height="10" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  back: (
    <>
      <path d="M9 14 4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </>
  ),
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="9.5" rx="2" />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
  left: <path d="M15 6l-6 6 6 6" />,
  right: <path d="M9 6l6 6-6 6" />,
  copy: (
    <>
      <rect x="8.5" y="8.5" width="11" height="11" rx="2" />
      <path d="M5 15.5V6a1 1 0 0 1 1-1h9.5" />
    </>
  ),
  play: <path d="M8 5.5v13l10.5-6.5z" fill="currentColor" />,
  pause: <path d="M8.5 5.5v13M15.5 5.5v13" />,
  star: (
    <path
      d="M12 3.6l2.6 5.3 5.8.9-4.2 4.1 1 5.8L12 17l-5.2 2.7 1-5.8-4.2-4.1 5.8-.9z"
      fill="currentColor"
      stroke="none"
    />
  ),
  ig: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.2" cy="6.8" r=".9" fill="currentColor" stroke="none" />
    </>
  ),
  tiktok: (
    <>
      <path d="M13.5 4v10.6a3.4 3.4 0 1 1-3.4-3.4" />
      <path d="M13.5 4c.5 2.7 2.3 4.4 5 4.6" />
    </>
  ),
  pinterest: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M10.6 20.2l1.9-8M9.6 14.3c-1.6-2.9.4-6.3 3.4-6.3 2.6 0 4 1.8 3.7 4-.3 2.4-1.9 3.9-3.6 3.5" />
    </>
  ),
  menu: <path d="M4 7.5h16M4 12h16M4 16.5h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  bag: (
    <>
      <path d="M5.5 8h13l-1.2 12.2H6.7L5.5 8Z" />
      <path d="M9 10V6.8a3 3 0 0 1 6 0V10" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="M4 7l8 6 8-6" />
    </>
  ),
  share: (
    <>
      <path d="M12 14.5V4M8 7.5l4-4 4 4" />
      <path d="M8 10.5H6v9.5h12v-9.5h-2" />
    </>
  ),
  down: (
    <>
      <path d="M12 4v10.5M8 11l4 4 4-4" />
      <path d="M5 19.5h14" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="M15.5 15.5 20 20" />
    </>
  ),
} as const

export type IconName = keyof typeof PATHS

export default function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className ? `i ${className}` : 'i'} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name]}
    </svg>
  )
}
