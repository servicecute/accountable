import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState } from 'react'
import { today } from '../lib/utils'
import { CategoryTag, EmptyState } from '../components/ui-kit'

export const Route = createFileRoute('/_app/commitments')({
  component: CommitmentsPage,
})

const CATEGORIES = ['all', 'health', 'work', 'mind', 'habit', 'fitness', 'learning']

function CommitmentsPage() {
  const commitments = useQuery(api.commitments.list) ?? []
  const todayStr = today()
  const todayCheckIns = useQuery(api.checkIns.listByDate, { date: todayStr }) ?? []
  const toggle = useMutation(api.checkIns.toggle)
  const remove = useMutation(api.commitments.remove)
  const [filter, setFilter] = useState('all')

  const checkedIds = new Set(todayCheckIns.map((c) => c.commitmentId))
  const filtered = filter === 'all' ? commitments : commitments.filter((c) => c.category === filter)

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h2 className="text-[26px] font-medium tracking-tight" style={{ color: 'var(--tx)' }}>All commitments</h2>
        <p className="text-[13px] font-light mt-1" style={{ color: 'var(--t2)' }}>Everything you've committed to, by category.</p>
      </div>

      <div className="flex gap-1 p-1 rounded-lg border w-fit mb-5" style={{ background: 'var(--s1)', borderColor: 'var(--b1)' }}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className="px-3.5 py-1.5 rounded-md text-[12px] font-medium cursor-pointer transition-all capitalize"
            style={{
              background: filter === cat ? 'var(--s3)' : 'transparent',
              color: filter === cat ? 'var(--tx)' : 'var(--t2)',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0
        ? <EmptyState icon="◇" message="No commitments here yet." />
        : filtered.map((c) => {
          const isDone = checkedIds.has(c._id)
          return (
            <div
              key={c._id}
              className="rounded-xl border p-3.5 flex items-center gap-3 mb-2 group transition-colors"
              style={{ background: 'var(--s1)', borderColor: 'var(--b1)' }}
              onMouseEnter={(e) => (e.currentTarget.style.borderColor = 'var(--b2)')}
              onMouseLeave={(e) => (e.currentTarget.style.borderColor = 'var(--b1)')}
            >
              <button
                onClick={() => toggle({ commitmentId: c._id, date: todayStr })}
                className="w-6 h-6 rounded-full border-2 flex items-center justify-center text-[12px] shrink-0 cursor-pointer transition-all"
                style={{
                  background: isDone ? 'var(--gr)' : 'transparent',
                  borderColor: isDone ? 'var(--gr)' : 'var(--b2)',
                  color: isDone ? '#0e0e10' : 'transparent',
                }}
              >
                {isDone ? '✓' : ''}
              </button>
              <div className="flex-1 min-w-0">
                <div className="text-[14px] font-medium mb-0.5" style={{ color: isDone ? 'var(--t3)' : 'var(--tx)', textDecoration: isDone ? 'line-through' : 'none' }}>{c.title}</div>
                <div className="flex items-center gap-2 flex-wrap">
                  <CategoryTag category={c.category} />
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ background: 'var(--s3)', color: 'var(--t2)' }}>{c.difficulty}</span>
                  {c.reminder && <span className="text-[10px]" style={{ color: 'var(--t3)' }}>⏰ {c.reminder}</span>}
                </div>
                {c.why && <div className="text-[11px] mt-1 italic" style={{ color: 'var(--t3)' }}>"{c.why.slice(0, 70)}{c.why.length > 70 ? '…' : ''}"</div>}
              </div>
              <div className="opacity-0 group-hover:opacity-100 flex gap-1.5 transition-opacity">
                <button
                  onClick={() => remove({ id: c._id })}
                  className="w-6 h-6 rounded-md border flex items-center justify-center text-[12px] cursor-pointer transition-all hover:bg-[var(--rb)] hover:text-[var(--rd)] hover:border-[var(--rd)]"
                  style={{ background: 'transparent', borderColor: 'var(--b1)', color: 'var(--t2)' }}
                >×</button>
              </div>
            </div>
          )
        })
      }
    </div>
  )
}
