import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useMutation } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { useState } from 'react'
import { today, formatDate, REFLECT_PROMPTS } from '../lib/utils'
import { Card } from '../components/ui-kit'

export const Route = createFileRoute('/_app/reflect')({
  component: ReflectPage,
})

function ReflectPage() {
  const reflections = useQuery(api.reflections.list) ?? []
  const addReflection = useMutation(api.reflections.add)
  const [promptIdx, setPromptIdx] = useState(0)
  const [text, setText] = useState('')

  async function handleSave() {
    if (!text.trim()) return
    await addReflection({ date: today(), prompt: REFLECT_PROMPTS[promptIdx], text: text.trim() })
    setText('')
  }

  const inputStyle = { background: 'var(--s2)', borderColor: 'var(--b1)', color: 'var(--tx)' }

  return (
    <div className="fade-in">
      <div className="mb-7">
        <h2 className="text-[26px] font-medium tracking-tight" style={{ color: 'var(--tx)' }}>Daily reflection</h2>
        <p className="text-[13px] font-light mt-1" style={{ color: 'var(--t2)' }}>A moment to pause and look inward.</p>
      </div>

      <Card className="mb-4">
        <div className="rounded-lg p-3 mb-2.5 border-l-[3px]" style={{ background: 'var(--s2)', borderLeftColor: 'var(--ac)' }}>
          <p className="text-[13px] italic font-light" style={{ color: 'var(--t2)' }}>{REFLECT_PROMPTS[promptIdx]}</p>
        </div>
        <textarea
          className="w-full rounded-lg px-3 py-2 text-[13px] border outline-none transition-colors focus:border-[var(--ac)]"
          style={{ ...inputStyle, resize: 'vertical', minHeight: 80 }}
          placeholder="Write freely — this is just for you."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="flex items-center justify-between mt-2.5">
          <button
            onClick={() => setPromptIdx((promptIdx + 1) % REFLECT_PROMPTS.length)}
            className="px-3 py-1.5 rounded-lg text-[12px] font-medium border cursor-pointer transition-all hover:bg-[var(--s2)]"
            style={{ background: 'transparent', borderColor: 'var(--b2)', color: 'var(--t2)' }}
          >
            Different prompt
          </button>
          <button onClick={handleSave} className="px-4 py-2 rounded-lg text-[13px] font-medium cursor-pointer" style={{ background: 'var(--ac)', color: '#0e0e10' }}>Save</button>
        </div>
      </Card>

      {reflections.length > 0 && (
        <>
          <div className="text-[11px] font-medium uppercase tracking-widest mb-2.5" style={{ color: 'var(--t3)' }}>Past reflections</div>
          {reflections.map((r) => (
            <Card key={r._id} className="mb-2.5 py-3.5 px-4">
              <div className="text-[11px] mb-1.5" style={{ color: 'var(--t3)' }}>{formatDate(r.date)} · <em>{r.prompt}</em></div>
              <p className="text-[13px] font-light leading-relaxed" style={{ color: 'var(--t2)' }}>{r.text}</p>
            </Card>
          ))}
        </>
      )}
    </div>
  )
}
