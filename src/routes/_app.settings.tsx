import { createFileRoute } from '@tanstack/react-router'
import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { Card } from '../components/ui-kit'

export const Route = createFileRoute('/_app/settings')({
  component: SettingsPage,
})

function SettingsPage() {
  const commitments = useQuery(api.commitments.list) ?? []
  const reminders = commitments.filter((c) => c.reminder)

  function reqNotif() {
    if ('Notification' in window) {
      Notification.requestPermission()
    }
  }

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h2 className="text-[26px] font-medium tracking-tight" style={{ color: 'var(--tx)' }}>Settings</h2>
        <p className="text-[13px] font-light mt-1" style={{ color: 'var(--t2)' }}>Reminders, notifications and data.</p>
      </div>

      <Card>
        {/* Reminders */}
        <div className="mb-6">
          <h4 className="text-[12px] font-medium uppercase tracking-wider pb-2 mb-2.5 border-b" style={{ color: 'var(--t3)', borderColor: 'var(--b1)' }}>Reminders</h4>
          {reminders.length === 0
            ? <p className="text-[12px]" style={{ color: 'var(--t3)' }}>No reminders set. Add a time when creating a commitment.</p>
            : reminders.map((c) => (
              <div key={c._id} className="rounded-lg p-2.5 mb-2 flex items-center gap-2.5" style={{ background: 'var(--s2)' }}>
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: 'var(--ac)' }} />
                <span className="flex-1 text-[13px]" style={{ color: 'var(--t2)' }}>{c.title.slice(0, 40)}</span>
                <span className="text-[12px] font-medium" style={{ color: 'var(--ac)' }}>{c.reminder}</span>
              </div>
            ))
          }
          <p className="text-[12px] mt-2 font-light" style={{ color: 'var(--t3)' }}>Reminders set when adding a commitment. Browser notifications must be allowed.</p>
          <button
            onClick={reqNotif}
            className="mt-2.5 px-3 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer transition-all hover:bg-[var(--s2)]"
            style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}
          >Enable browser notifications</button>
        </div>

        {/* Daily nudge */}
        <div className="mb-6">
          <h4 className="text-[12px] font-medium uppercase tracking-wider pb-2 mb-2.5 border-b" style={{ color: 'var(--t3)', borderColor: 'var(--b1)' }}>Daily nudge</h4>
          <div className="flex items-center gap-2.5 mb-2">
            <label className="text-[13px] font-normal" style={{ color: 'var(--t2)', textTransform: 'none', letterSpacing: 0 }}>Send a daily check-in nudge at</label>
            <input
              type="text"
              placeholder="20:00"
              className="w-20 rounded-lg px-3 py-2 text-[13px] border outline-none transition-colors focus:border-[var(--ac)]"
              style={{ background: 'var(--s2)', borderColor: 'var(--b1)', color: 'var(--tx)' }}
            />
            <button className="px-3 py-1.5 rounded-lg text-[12px] font-medium cursor-pointer" style={{ background: 'var(--ac)', color: '#0e0e10' }}>Save</button>
          </div>
          <p className="text-[12px] font-light" style={{ color: 'var(--t3)' }}>A gentle reminder if you haven't checked in by this time.</p>
        </div>

        {/* Export */}
        <div>
          <h4 className="text-[12px] font-medium uppercase tracking-wider pb-2 mb-2.5 border-b" style={{ color: 'var(--t3)', borderColor: 'var(--b1)' }}>Export data</h4>
          <p className="text-[12px] font-light mb-2.5" style={{ color: 'var(--t2)' }}>Download all your commitments, check-ins and reflections.</p>
          <div className="flex gap-2 flex-wrap">
            <button className="px-3.5 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer transition-all hover:bg-[var(--s2)]" style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}>Export as JSON</button>
            <button className="px-3.5 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer transition-all hover:bg-[var(--s2)]" style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}>Export as CSV</button>
            <button className="px-3.5 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer transition-all" style={{ background: 'transparent', borderColor: 'var(--rb)', color: 'var(--rd)' }}>Clear all data</button>
          </div>
        </div>
      </Card>
    </div>
  )
}
