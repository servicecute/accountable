import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState } from 'react'
import { today, greet, TEMPLATES } from '../lib/utils'
import { Card, CategoryTag, ProgressBar, SectionTitle, EmptyState } from '../components/ui-kit'

export const Route = createFileRoute('/_app/')({
  component: TodayPage,
})

function TodayPage() {
  const commitments = useQuery(api.commitments.list) ?? []
  const todayStr = today()
  const todayCheckIns = useQuery(api.checkIns.listByDate, { date: todayStr }) ?? []
  const weekCheckIns = useQuery(api.checkIns.listRange, {
    startDate: (() => { const d = new Date(); d.setDate(d.getDate() - 6); return d.toISOString().slice(0, 10) })(),
    endDate: todayStr,
  }) ?? []

  const toggle = useMutation(api.checkIns.toggle)
  const addCommitment = useMutation(api.commitments.add)
  const removeCommitment = useMutation(api.commitments.remove)

  const [showAdd, setShowAdd] = useState(false)
  const [showTpl, setShowTpl] = useState(false)
  const [form, setForm] = useState({ title: '', category: 'habit', frequency: 'daily', difficulty: 'easy', reminder: '', why: '' })

  const checkedIds = new Set(todayCheckIns.map((c) => c.commitmentId))
  const done = commitments.filter((c) => checkedIds.has(c._id)).length
  const pct = commitments.length ? Math.round(done / commitments.length * 100) : 0

  const weekDone = weekCheckIns.length
  const weekTotal = commitments.length * 7
  const weekPct = weekTotal ? Math.round(weekDone / weekTotal * 100) : 0

  const bestStreak = commitments.reduce((best, c) => {
    let s = 0
    const d = new Date()
    for (let i = 0; i < 365; i++) {
      const ds = d.toISOString().slice(0, 10)
      if (weekCheckIns.some((ci) => ci.commitmentId === c._id && ci.date === ds)) {
        s++; d.setDate(d.getDate() - 1)
      } else break
    }
    return Math.max(best, s)
  }, 0)

  async function handleAdd() {
    if (!form.title.trim()) return
    await addCommitment({
      title: form.title.trim(),
      category: form.category as any,
      frequency: form.frequency as any,
      difficulty: form.difficulty as any,
      reminder: form.reminder || undefined,
      why: form.why || undefined,
    })
    setForm({ title: '', category: 'habit', frequency: 'daily', difficulty: 'easy', reminder: '', why: '' })
    setShowAdd(false)
  }

  async function handleTemplate(t: typeof TEMPLATES[number]) {
    await addCommitment({ ...t } as any)
    setShowTpl(false)
  }

  const inputCls = 'w-full rounded-lg px-3 py-2 text-[13px] border outline-none transition-colors focus:border-[var(--ac)]'
  const inputStyle = { background: 'var(--s2)', borderColor: 'var(--b1)', color: 'var(--tx)' }

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h2 className="text-[26px] font-medium tracking-tight" style={{ color: 'var(--tx)' }}>{greet()}</h2>
        <p className="text-[13px] font-light mt-1" style={{ color: 'var(--t2)' }}>Here's what you committed to today.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2.5 mb-5">
        {[
          { label: 'Done today', value: done, sub: `of ${commitments.length}` },
          { label: 'Best streak', value: bestStreak, sub: 'days running' },
          { label: 'This week', value: `${weekPct}%`, sub: 'completion' },
          { label: 'Active', value: commitments.length, sub: 'commitments' },
        ].map(({ label, value, sub }) => (
          <div key={label} className="rounded-xl border p-4" style={{ background: 'var(--s1)', borderColor: 'var(--b1)' }}>
            <div className="text-[10px] uppercase tracking-widest font-medium mb-1.5" style={{ color: 'var(--t3)' }}>{label}</div>
            <div className="text-[26px] font-semibold leading-none" style={{ color: 'var(--tx)' }}>{value}</div>
            <div className="text-[11px] mt-1 font-light" style={{ color: 'var(--t2)' }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <Card className="mb-5 py-3.5 px-4">
        <div className="flex justify-between items-center mb-1.5">
          <span className="text-[12px]" style={{ color: 'var(--t2)' }}>Today's progress</span>
          <span className="text-[12px] font-medium" style={{ color: 'var(--ac)' }}>{pct}%</span>
        </div>
        <ProgressBar value={pct} />
      </Card>

      {/* Header row */}
      <div className="flex items-center justify-between mb-3">
        <SectionTitle>Today's commitments</SectionTitle>
        <div className="flex gap-1.5">
          <button
            onClick={() => setShowTpl(true)}
            className="px-3 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer transition-all hover:bg-[var(--s2)]"
            style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}
          >
            Templates
          </button>
          <button
            onClick={() => setShowAdd(!showAdd)}
            className="px-3 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer transition-all hover:bg-[var(--s2)]"
            style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}
          >
            + Add
          </button>
        </div>
      </div>

      {/* Add form */}
      {showAdd && (
        <div className="rounded-xl border p-5 mb-5" style={{ background: 'var(--s1)', borderColor: 'var(--b2)' }}>
          <h3 className="text-[14px] font-medium mb-3.5" style={{ color: 'var(--tx)' }}>New commitment</h3>
          <div className="mb-2.5">
            <label className="block text-[10px] uppercase tracking-wider font-medium mb-1" style={{ color: 'var(--t3)' }}>Title</label>
            <input className={inputCls} style={inputStyle} placeholder="e.g. 30 mins deep work…" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div className="grid grid-cols-3 gap-2 mb-2.5">
            {(['category', 'frequency', 'difficulty'] as const).map((field) => (
              <div key={field}>
                <label className="block text-[10px] uppercase tracking-wider font-medium mb-1" style={{ color: 'var(--t3)' }}>{field}</label>
                <select className={inputCls} style={{ ...inputStyle, appearance: 'auto' }} value={form[field]} onChange={(e) => setForm({ ...form, [field]: e.target.value })}>
                  {field === 'category' && ['habit', 'health', 'work', 'mind', 'fitness', 'learning'].map((v) => <option key={v} value={v}>{v}</option>)}
                  {field === 'frequency' && ['daily', 'weekdays', 'weekly'].map((v) => <option key={v} value={v}>{v}</option>)}
                  {field === 'difficulty' && ['easy', 'medium', 'hard'].map((v) => <option key={v} value={v}>{v}</option>)}
                </select>
              </div>
            ))}
          </div>
          <div className="mb-2.5">
            <label className="block text-[10px] uppercase tracking-wider font-medium mb-1" style={{ color: 'var(--t3)' }}>Reminder (optional)</label>
            <input className={inputCls} style={inputStyle} placeholder="e.g. 08:00" value={form.reminder} onChange={(e) => setForm({ ...form, reminder: e.target.value })} />
          </div>
          <div className="mb-3.5">
            <label className="block text-[10px] uppercase tracking-wider font-medium mb-1" style={{ color: 'var(--t3)' }}>Why this matters</label>
            <textarea className={inputCls} style={{ ...inputStyle, resize: 'vertical', minHeight: 62 }} placeholder="Your reason…" value={form.why} onChange={(e) => setForm({ ...form, why: e.target.value })} />
          </div>
          <div className="flex gap-2 justify-end">
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium border cursor-pointer" style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}>Cancel</button>
            <button onClick={handleAdd} className="px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer" style={{ background: 'var(--ac)', color: '#0e0e10' }}>Add commitment</button>
          </div>
        </div>
      )}

      {/* Commitment list */}
      {commitments.length === 0
        ? <EmptyState icon="◈" message="No commitments yet. Add one or use a template." />
        : commitments.map((c) => {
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
                  {c.reminder && <span className="text-[10px]" style={{ color: 'var(--t3)' }}>⏰ {c.reminder}</span>}
                  <span className="text-[10px]" style={{ color: 'var(--t3)' }}>{c.frequency}</span>
                </div>
              </div>
              <div className="opacity-0 group-hover:opacity-100 flex gap-1.5 transition-opacity">
                <button
                  onClick={() => removeCommitment({ id: c._id })}
                  className="w-6 h-6 rounded-md border flex items-center justify-center text-[12px] cursor-pointer transition-all hover:bg-[var(--rb)] hover:text-[var(--rd)] hover:border-[var(--rd)]"
                  style={{ background: 'transparent', borderColor: 'var(--b1)', color: 'var(--t2)' }}
                >×</button>
              </div>
            </div>
          )
        })
      }

      {/* Templates modal */}
      {showTpl && (
        <div className="fixed inset-0 flex items-center justify-center z-50" style={{ background: 'rgba(0,0,0,0.75)' }}>
          <div className="rounded-xl border p-7 w-full max-w-md" style={{ background: 'var(--s1)', borderColor: 'var(--b2)' }}>
            <h3 className="text-[18px] font-medium mb-4" style={{ color: 'var(--tx)' }}>Commitment templates</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              {TEMPLATES.map((t, i) => (
                <button
                  key={i}
                  onClick={() => handleTemplate(t)}
                  className="rounded-lg border p-3 text-left cursor-pointer transition-all hover:border-[var(--b2)] hover:bg-[var(--s3)]"
                  style={{ background: 'var(--s2)', borderColor: 'var(--b1)' }}
                >
                  <div className="text-[13px] font-medium mb-1" style={{ color: 'var(--tx)' }}>{t.title}</div>
                  <div className="flex items-center gap-1.5">
                    <CategoryTag category={t.category} />
                    <span className="text-[11px]" style={{ color: 'var(--t2)' }}>{t.frequency}</span>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button onClick={() => setShowTpl(false)} className="px-4 py-2 rounded-lg text-[13px] font-medium border cursor-pointer" style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
