import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState } from 'react'
import { today, dateRange, WEEKLY_PROMPTS } from '../lib/utils'
import { Card, ProgressBar } from '../components/ui-kit'

export const Route = createFileRoute('/_app/weekly')({
  component: WeeklyPage,
})

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const CAT_COLORS: Record<string, string> = {
  health: 'var(--gr)', work: 'var(--bl)', mind: 'var(--ac)',
  habit: 'var(--am)', fitness: 'var(--gr)', learning: 'var(--bl)',
}

function WeeklyPage() {
  const commitments = useQuery(api.commitments.list) ?? []
  const todayStr = today()
  const now = new Date()
  const startDate = (() => { const d = new Date(now); d.setDate(d.getDate() - 6); return d.toISOString().slice(0, 10) })()
  const weekCheckIns = useQuery(api.checkIns.listRange, { startDate, endDate: todayStr }) ?? []
  const addReview = useMutation(api.weeklyReviews.add)

  const [promptIdx] = useState(0)
  const [text, setText] = useState('')

  const todayDay = (now.getDay() + 6) % 7
  const weekDates = DAYS.map((_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() + (i - todayDay))
    return d.toISOString().slice(0, 10)
  })

  const totalDone = weekCheckIns.length
  const totalPossible = commitments.length * 7
  const pct = totalPossible ? Math.round(totalDone / totalPossible * 100) : 0

  const summary = pct >= 80
    ? 'Outstanding week. You showed up consistently — that compounds over time.'
    : pct >= 50
    ? 'Solid effort. More than half your commitments kept. Identify what tripped the rest.'
    : pct > 0
    ? "Tough week. That's data, not judgment. What one thing can shift next week?"
    : 'No check-ins recorded yet this week. Every day is a fresh start.'

  async function handleSave() {
    if (!text.trim()) return
    await addReview({ date: todayStr, prompt: WEEKLY_PROMPTS[promptIdx], text: text.trim() })
    setText('')
  }

  const inputStyle = { background: 'var(--s2)', borderColor: 'var(--b1)', color: 'var(--tx)' }

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h2 className="text-[26px] font-medium tracking-tight" style={{ color: 'var(--tx)' }}>Weekly review</h2>
        <p className="text-[13px] font-light mt-1" style={{ color: 'var(--t2)' }}>How did you do this week? Honest reflection here.</p>
      </div>

      <Card className="mb-4">
        <div className="flex items-center justify-between mb-3.5">
          <span className="text-[13px] font-medium" style={{ color: 'var(--tx)' }}>This week's check-ins</span>
          <span className="text-[12px]" style={{ color: 'var(--t2)' }}>{pct}% this week</span>
        </div>
        <div className="grid grid-cols-7 gap-1.5 mb-4">
          {DAYS.map((day, i) => {
            const ds = weekDates[i]
            const dayDone = weekCheckIns.filter((ci) => ci.date === ds).length
            const isToday = ds === todayStr
            return (
              <div key={day} className="text-center">
                <div className="text-[10px] uppercase tracking-wider font-medium mb-1.5" style={{ color: 'var(--t3)' }}>{day}</div>
                {commitments.slice(0, 5).map((c) => (
                  <div
                    key={c._id}
                    className="w-2 h-2 rounded-full mx-auto mb-0.5"
                    style={{
                      background: weekCheckIns.some((ci) => ci.commitmentId === c._id && ci.date === ds)
                        ? isToday ? 'var(--ac)' : 'var(--gr)'
                        : 'var(--s3)',
                    }}
                  />
                ))}
                <div className="text-[10px] mt-1" style={{ color: 'var(--t3)' }}>{dayDone}</div>
              </div>
            )
          })}
        </div>
        <p className="text-[13px] font-light leading-relaxed border-t pt-3" style={{ color: 'var(--t2)', borderColor: 'var(--b1)' }}>{summary}</p>
      </Card>

      <Card className="mb-4">
        <div className="text-[13px] font-medium mb-3.5" style={{ color: 'var(--tx)' }}>Commitment performance this week</div>
        {commitments.length === 0
          ? <p className="text-[12px]" style={{ color: 'var(--t3)' }}>No commitments yet.</p>
          : commitments.map((c) => {
            const done = weekCheckIns.filter((ci) => ci.commitmentId === c._id).length
            const p = Math.round(done / 7 * 100)
            return (
              <div key={c._id} className="mb-3.5">
                <div className="flex justify-between mb-1 text-[12px]">
                  <span style={{ color: 'var(--t2)' }}>{c.title.slice(0, 36)}{c.title.length > 36 ? '…' : ''}</span>
                  <span style={{ color: 'var(--t2)' }}>{p}%</span>
                </div>
                <div className="rounded-full h-1.5 overflow-hidden" style={{ background: 'var(--s3)' }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${p}%`, background: CAT_COLORS[c.category] ?? 'var(--ac)' }} />
                </div>
              </div>
            )
          })
        }
      </Card>

      <Card>
        <div className="text-[13px] font-medium mb-3" style={{ color: 'var(--tx)' }}>Weekly reflection</div>
        <div className="rounded-lg p-3 mb-2.5 border-l-[3px]" style={{ background: 'var(--s2)', borderLeftColor: 'var(--ac)' }}>
          <p className="text-[13px] italic font-light" style={{ color: 'var(--t2)' }}>{WEEKLY_PROMPTS[promptIdx]}</p>
        </div>
        <textarea
          className="w-full rounded-lg px-3 py-2 text-[13px] border outline-none transition-colors focus:border-[var(--ac)]"
          style={{ ...inputStyle, resize: 'vertical', minHeight: 80 }}
          placeholder="Write your weekly review…"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex justify-end mt-3.5">
          <button onClick={handleSave} className="px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer" style={{ background: 'var(--ac)', color: '#0e0e10' }}>Save review</button>
        </div>
      </Card>
    </div>
  )
}
