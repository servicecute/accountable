import { cn, CATEGORY_COLORS } from '../lib/utils'

export function CategoryTag({ category }: { category: string }) {
  const colors = CATEGORY_COLORS[category] ?? { bg: 'bg-[var(--s3)]', text: 'text-[var(--t2)]' }
  return (
    <span className={cn('text-[10px] px-1.5 py-0.5 rounded-full font-medium', colors.bg, colors.text)}>
      {category}
    </span>
  )
}

export function ProgressBar({ value, green }: { value: number; green?: boolean }) {
  return (
    <div className="rounded-full h-1.5 overflow-hidden" style={{ background: 'var(--s3)' }}>
      <div
        className="h-full rounded-full transition-all duration-300"
        style={{ width: `${value}%`, background: green ? 'var(--gr)' : 'var(--ac)' }}
      />
    </div>
  )
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={cn('rounded-xl border p-5', className)}
      style={{ background: 'var(--s1)', borderColor: 'var(--b1)' }}
    >
      {children}
    </div>
  )
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <span className="text-[11px] font-medium uppercase tracking-widest" style={{ color: 'var(--t3)' }}>
      {children}
    </span>
  )
}

export function EmptyState({ icon, message }: { icon: string; message: string }) {
  return (
    <div className="text-center py-10 px-5" style={{ color: 'var(--t3)' }}>
      <div className="text-3xl mb-1.5">{icon}</div>
      <p className="text-[13px] font-light">{message}</p>
    </div>
  )
}
