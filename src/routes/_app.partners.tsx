import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState } from 'react'
import { today } from '../lib/utils'
import { Card, EmptyState, SectionTitle } from '../components/ui-kit'

export const Route = createFileRoute('/_app/partners')({
  component: PartnersPage,
})

function PartnersPage() {
  const partners = useQuery(api.partners.list) ?? []
  const addPartner = useMutation(api.partners.add)
  const removePartner = useMutation(api.partners.remove)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')

  async function handleAdd() {
    if (!name.trim() || !email.trim()) return
    try {
      await addPartner({ name: name.trim(), email: email.trim(), added: today() })
      setName(''); setEmail(''); setMsg('')
    } catch {}
  }

  const inputCls = 'w-full rounded-lg px-3 py-2 text-[13px] border outline-none transition-colors focus:border-[var(--ac)]'
  const inputStyle = { background: 'var(--s2)', borderColor: 'var(--b1)', color: 'var(--tx)' }

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h2 className="text-[26px] font-medium tracking-tight" style={{ color: 'var(--tx)' }}>Accountability partners</h2>
        <p className="text-[13px] font-light mt-1" style={{ color: 'var(--t2)' }}>Share progress with someone you trust.</p>
      </div>

      <Card className="mb-4">
        <div className="text-[13px] font-medium mb-3" style={{ color: 'var(--tx)' }}>Invite a partner</div>
        <div className="flex gap-2 mb-2.5">
          <div className="flex-1">
            <label className="block text-[10px] uppercase tracking-wider font-medium mb-1" style={{ color: 'var(--t3)' }}>Their name</label>
            <input className={inputCls} style={inputStyle} placeholder="e.g. Alex" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="flex-[2]">
            <label className="block text-[10px] uppercase tracking-wider font-medium mb-1" style={{ color: 'var(--t3)' }}>Email address</label>
            <input type="email" className={inputCls} style={inputStyle} placeholder="alex@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>
        <div className="mb-3">
          <label className="block text-[10px] uppercase tracking-wider font-medium mb-1" style={{ color: 'var(--t3)' }}>Message (optional)</label>
          <textarea className={inputCls} style={{ ...inputStyle, resize: 'vertical', minHeight: 50 }} placeholder="Keep me honest — I'm working on my daily habits!" value={msg} onChange={(e) => setMsg(e.target.value)} />
        </div>
        <div className="flex justify-end">
          <button onClick={handleAdd} className="px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer" style={{ background: 'var(--ac)', color: '#0e0e10' }}>Send invite</button>
        </div>
      </Card>

      <div className="flex items-center justify-between mb-3">
        <SectionTitle>Your partners</SectionTitle>
      </div>

      {partners.length === 0
        ? <EmptyState icon="◑" message="No partners yet. Invite someone above." />
        : partners.map((p) => {
          const initials = p.name.split(' ').map((w: string) => w[0]).join('').slice(0, 2).toUpperCase()
          return (
            <div key={p._id} className="rounded-lg border p-3.5 mb-2.5 flex items-center gap-3" style={{ background: 'var(--s2)', borderColor: 'var(--b1)' }}>
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-[13px] font-medium shrink-0" style={{ background: 'var(--ac2)', color: 'var(--ac)' }}>{initials}</div>
              <div className="flex-1">
                <div className="text-[13px] font-medium" style={{ color: 'var(--tx)' }}>{p.name}</div>
                <div className="text-[11px]" style={{ color: 'var(--t2)' }}>{p.email}</div>
              </div>
              <span className="text-[11px]" style={{ color: 'var(--gr)' }}>Invited</span>
              <button
                onClick={() => removePartner({ id: p._id })}
                className="w-6 h-6 rounded-md border flex items-center justify-center text-[12px] cursor-pointer ml-1.5 transition-all hover:bg-[var(--rb)] hover:text-[var(--rd)] hover:border-[var(--rd)]"
                style={{ background: 'transparent', borderColor: 'var(--b1)', color: 'var(--t2)' }}
              >×</button>
            </div>
          )
        })
      }

      <Card className="mt-3.5">
        <div className="text-[13px] font-medium mb-2.5" style={{ color: 'var(--tx)' }}>Shareable progress link</div>
        <div className="rounded-lg p-2.5 text-[12px] font-mono mb-2.5 break-all" style={{ background: 'var(--s2)', color: 'var(--t2)' }}>
          accountable.app/p/your-unique-code
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => navigator.clipboard.writeText('accountable.app/p/your-unique-code')}
            className="px-3 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer transition-all hover:bg-[var(--s2)]"
            style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}
          >Copy link</button>
          <span className="text-[11px]" style={{ color: 'var(--t3)' }}>Partners can view your check-ins (read only)</span>
        </div>
      </Card>
    </div>
  )
}
