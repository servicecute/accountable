import { Link, useRouterState } from '@tanstack/react-router'
import { cn } from '../lib/utils'

const NAV = [
  { to: '/', label: 'Today', icon: '◈' },
  { to: '/commitments', label: 'All commitments', icon: '◇' },
  { to: '/weekly', label: 'Weekly review', icon: '◎' },
  { to: '/insights', label: 'Insights', icon: '◉' },
  { to: '/reflect', label: 'Reflect', icon: '✦' },
  { to: '/partners', label: 'Partners', icon: '◑' },
  { to: '/settings', label: 'Settings', icon: '⊙' },
]

export function Sidebar() {
  const { location } = useRouterState()
  const now = new Date()
  const dateStr = now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })

  return (
    <aside
      className="w-60 shrink-0 flex flex-col py-6 border-r"
      style={{ background: 'var(--s1)', borderColor: 'var(--b1)' }}
    >
      <div className="px-5 pb-5 border-b" style={{ borderColor: 'var(--b1)' }}>
        <h1 className="text-xl font-medium tracking-tight" style={{ color: 'var(--tx)' }}>Accountable</h1>
        <span className="text-[11px] mt-0.5 block" style={{ color: 'var(--t3)' }}>Stay on track</span>
      </div>

      <nav className="flex-1 px-2.5 py-4 space-y-0.5">
        {NAV.map(({ to, label, icon }) => {
          const active = location.pathname === to
          return (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] transition-all duration-150 no-underline',
                active
                  ? 'font-medium'
                  : 'font-normal hover:bg-[var(--s2)]',
              )}
              style={{
                background: active ? 'var(--ac2)' : undefined,
                color: active ? 'var(--ac)' : 'var(--t2)',
              }}
            >
              <span className="w-4 text-center text-sm">{icon}</span>
              {label}
            </Link>
          )
        })}
      </nav>

      <div className="px-5 pt-4 border-t text-[11px]" style={{ borderColor: 'var(--b1)', color: 'var(--t3)' }}>
        {dateStr}
      </div>
    </aside>
  )
}
