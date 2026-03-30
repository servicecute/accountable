import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { today, dateRange } from '../lib/utils'
import { Card } from '../components/ui-kit'

export const Route = createFileRoute('/_app/insights')({
  component: InsightsPage,
})

const CAT_COLORS: Record<string, string> = {
  health: 'var(--gr)', work: 'var(--bl)', mind: 'var(--ac)',
  habit: 'var(--am)', fitness: 'var(--gr)', learning: 'var(--bl)',
}

function InsightsPage() {
  const commitments = useQuery(api.commitments.list) ?? []
  const todayStr = today()
  const ninetyDaysAgo = (() => { const d = new Date(); d.setDate(d.getDate() - 89); return d.toISOString().slice(0, 10) })()
  const allCheckIns = useQuery(api.checkIns.listRange, { startDate: ninetyDaysAgo, endDate: todayStr }) ?? []

  const dates90 = dateRange(90)
  const dates30 = dateRange(30)

  // Heatmap
  const heatmapCells = dates90.map((ds) => {
    const count = allCheckIns.filter((ci) => ci.date === ds).length
    const total = commitments.length || 1
    const ratio = count / total
    const cls = ratio > 0.75 ? 4 : ratio > 0.5 ? 3 : ratio > 0.25 ? 2 : ratio > 0 ? 1 : 0
    return { ds, cls }
  })

  const heatColors = ['var(--s3)', 'rgba(167,139,250,.2)', 'rgba(167,139,250,.45)', 'rgba(167,139,250,.7)', 'var(--ac)']

  // Sparkline
  const sparkVals = dates30.map((ds) => allCheckIns.filter((ci) => ci.date === ds).length)
  const sparkMax = Math.max(...sparkVals, 1)

  // Category bars (7-day)
  const sevenDaysAgo = (() => { const d = new Date(); d.setDate(d.getDate() - 6); return d.toISOString().slice(0, 10) })()
  const weekCheckIns = allCheckIns.filter((ci) => ci.date >= sevenDaysAgo)
  const categories = [...new Set(commitments.map((c) => c.category))]

  // Streak leaderboard
  const streaks = commitments.map((c) => {
    let s = 0
    const d = new Date()
    for (let i = 0; i < 365; i++) {
      const ds = d.toISOString().slice(0, 10)
      if (allCheckIns.some((ci) => ci.commitmentId === c._id && ci.date === ds)) {
        s++; d.setDate(d.getDate() - 1)
      } else break
    }
    return { ...c, streak: s }
  }).sort((a, b) => b.streak - a.streak).slice(0, 5)

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h2 className="text-[26px] font-medium tracking-tight" style={{ color: 'var(--tx)' }}>Insights</h2>
        <p className="text-[13px] font-light mt-1" style={{ color: 'var(--t2)' }}>Patterns and honest data from your habits.</p>
      </div>

      <Card className="mb-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[13px] font-medium" style={{ color: 'var(--tx)' }}>90-day activity</span>
          <span className="text-[11px]" style={{ color: 'var(--t3)' }}>darker = more done</span>
        </div>
        <div className="flex flex-wrap gap-0.5">
          {heatmapCells.map(({ ds, cls }) => (
            <div
              key={ds}
              className="w-3 h-3 rounded-sm"
              style={{
                background: heatColors[cls],
                outline: ds === todayStr ? '2px solid var(--ac)' : undefined,
                outlineOffset: ds === todayStr ? '1px' : undefined,
              }}
              title={`${ds}: ${allCheckIns.filter((ci) => ci.date === ds).length} done`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5 mt-2.5">
          <span className="text-[10px]" style={{ color: 'var(--t3)' }}>Less</span>
          {heatColors.map((c, i) => <div key={i} className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />)}
          <span className="text-[10px]" style={{ color: 'var(--t3)' }}>More</span>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <Card>
          <div className="text-[13px] font-medium mb-3" style={{ color: 'var(--tx)' }}>By category</div>
          {categories.length === 0
            ? <p className="text-[12px]" style={{ color: 'var(--t3)' }}>Add commitments to see breakdown.</p>
            : categories.map((cat) => {
              const items = commitments.filter((c) => c.category === cat)
              const done = weekCheckIns.filter((ci) => items.some((c) => c._id === ci.commitmentId)).length
              const p = items.length ? Math.round(done / (items.length * 7) * 100) : 0
              return (
                <div key={cat} className="mb-3">
                  <div className="flex justify-between mb-1 text-[12px]">
                    <span className="capitalize" style={{ color: 'var(--t2)' }}>{cat}</span>
                    <span style={{ color: 'var(--t2)' }}>{p}%</span>
                  </div>
                  <div className="rounded-full h-1.5 overflow-hidden" style={{ background: 'var(--s3)' }}>
                    <div className="h-full rounded-full" style={{ width: `${p}%`, background: CAT_COLORS[cat] ?? 'var(--ac)' }} />
                  </div>
                </div>
              )
            })
          }
        </Card>

        <Card>
          <div className="text-[13px] font-medium mb-1.5" style={{ color: 'var(--tx)' }}>Daily completions (30d)</div>
          <div className="flex items-end gap-0.5 h-12 mt-2">
            {sparkVals.map((v, i) => (
              <div
                key={i}
                className="flex-1 rounded-t-sm min-h-[3px] transition-all"
                style={{ height: `${Math.max(3, Math.round(v / sparkMax * 46))}px`, background: v > 0 ? 'var(--ac)' : 'var(--s3)' }}
              />
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <div className="text-[13px] font-medium mb-3" style={{ color: 'var(--tx)' }}>Streak leaderboard</div>
        {streaks.length === 0
          ? <p className="text-[12px]" style={{ color: 'var(--t3)' }}>No commitments yet.</p>
          : streaks.map((c, i) => (
            <div key={c._id} className="flex items-center gap-2.5 py-2 border-b last:border-0" style={{ borderColor: 'var(--b1)' }}>
              <span className="text-[13px] font-medium w-5" style={{ color: 'var(--t3)' }}>#{i + 1}</span>
              <span className="flex-1 text-[13px]" style={{ color: 'var(--tx)' }}>{c.title.slice(0, 40)}</span>
              <span className="text-[13px] font-medium" style={{ color: 'var(--am)' }}>{c.streak}d{c.streak > 0 ? ' 🔥' : ''}</span>
            </div>
          ))
        }
      </Card>
    </div>
  )
}
