import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Send, X } from 'lucide-react'
import { siteConfig } from '../config/site.js'
import { isSupabaseConfigured, supabase } from '../lib/supabase.js'
import './assistant-chat.css'

const greeting = 'ආයුබෝවන්! Hi! 👋 I’m the SS Solutions AI Assistant. Ask me about our services in Sinhala, English or Singlish.'
const quickQuestions = ['What services do you offer?', 'Website ekak hadanna kiyada?', 'IT support ගැන කියන්න']

function AssistantChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([{ role: 'assistant', content: greeting }])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const listRef = useRef(null)

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy, open])

  async function send(text) {
    const content = text.trim().slice(0, 800)
    if (!content || busy) return
    const next = [...messages, { role: 'user', content }]
    setMessages(next)
    setInput('')

    if (!isSupabaseConfigured || !supabase) {
      setMessages([...next, { role: 'assistant', content: `The assistant is not available right now. Please WhatsApp us at +${siteConfig.whatsappNumber}.` }])
      return
    }

    setBusy(true)
    try {
      const { data, error } = await supabase.functions.invoke('ai-assistant', {
        body: { messages: next.slice(1).map(({ role, content: c }) => ({ role, content: c })) },
      })
      if (error || !data?.ok) throw new Error('assistant failed')
      setMessages([...next, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages([...next, { role: 'assistant', content: `Sorry, I couldn’t answer just now. Please try again, or WhatsApp us at +${siteConfig.whatsappNumber} / email ${siteConfig.contactEmail}.` }])
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="assistant">
      {open && (
        <section aria-label="SS Solutions AI Assistant" className="assistant-panel">
          <header className="assistant-head">
            <strong>SS Solutions AI Assistant</strong>
            <button aria-label="Close assistant" onClick={() => setOpen(false)} type="button"><X size={18} /></button>
          </header>
          <div className="assistant-list" ref={listRef} aria-live="polite">
            {messages.map((m, i) => <p className={`assistant-msg ${m.role}`} key={i}>{m.content}</p>)}
            {busy && <p className="assistant-msg assistant typing">Typing…</p>}
            {messages.length === 1 && (
              <div className="assistant-quick">
                {quickQuestions.map((q) => <button key={q} onClick={() => send(q)} type="button">{q}</button>)}
              </div>
            )}
          </div>
          <form className="assistant-form" onSubmit={(e) => { e.preventDefault(); send(input) }}>
            <input aria-label="Your message" maxLength={800} onChange={(e) => setInput(e.target.value)} placeholder="Type your question…" value={input} />
            <button aria-label="Send" disabled={busy || !input.trim()} type="submit"><Send size={17} /></button>
          </form>
        </section>
      )}
      <button aria-label={open ? 'Close assistant' : 'Open SS Solutions AI Assistant'} className="assistant-fab" onClick={() => setOpen((v) => !v)} type="button">
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>
    </div>
  )
}

export default AssistantChat
