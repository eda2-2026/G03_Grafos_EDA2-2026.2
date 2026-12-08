import type { ReactNode, SVGProps } from 'react'

function base(children: ReactNode, p: SVGProps<SVGSVGElement>, size = 16) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...p}
    >
      {children}
    </svg>
  )
}
type P = SVGProps<SVGSVGElement> & { size?: number }
const mk = (children: ReactNode) => ({ size, ...p }: P) => base(children, p, size)

export const IconCheck = mk(<path d="M20 6 9 17l-5-5" />)
export const IconCalendar = mk(
  <>
    <rect x="3" y="4.5" width="18" height="16" rx="3" />
    <path d="M16 2.5v4M8 2.5v4M3 10h18" />
  </>,
)
export const IconLock = mk(
  <>
    <rect x="4" y="11" width="16" height="10" rx="2.5" />
    <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
  </>,
)
export const IconSearch = mk(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>,
)
export const IconChevronDown = mk(<path d="m6 9 6 6 6-6" />)
export const IconPlus = mk(<path d="M12 5v14M5 12h14" />)
export const IconMinus = mk(<path d="M5 12h14" />)
export const IconX = mk(<path d="M18 6 6 18M6 6l12 12" />)
export const IconFit = mk(<path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4" />)
export const IconHand = mk(
  <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7h-.5a6 6 0 0 1-5-2.7L3.7 15a1.6 1.6 0 0 1 2.6-1.8L8 15" />,
)
export const IconGrid = mk(
  <>
    <rect x="3.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="3.5" width="7" height="7" rx="1.5" />
    <rect x="3.5" y="13.5" width="7" height="7" rx="1.5" />
    <rect x="13.5" y="13.5" width="7" height="7" rx="1.5" />
  </>,
)
export const IconGraph = mk(
  <>
    <circle cx="6" cy="6" r="2.5" />
    <circle cx="6" cy="18" r="2.5" />
    <circle cx="18" cy="12" r="2.5" />
    <path d="M8.3 7.2 15.7 10.8M8.3 16.8l7.4-3.6" />
  </>,
)
export const IconSpark = mk(<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />)
export const IconArrowRight = mk(<path d="M5 12h14m-6-6 6 6-6 6" />)
export const IconClock = mk(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
)
export const IconAlert = mk(
  <>
    <path d="M12 3.5 2.5 20h19L12 3.5Z" />
    <path d="M12 10v4M12 17.2v.1" />
  </>,
)
export const IconBook = mk(
  <>
    <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
  </>,
)
