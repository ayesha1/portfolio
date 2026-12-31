import { useEffect, useRef, useState } from 'react'

/* The bird in the bottom-right corner. Answers are scripted for now: nothing is
   sent anywhere and there is no key or API behind it. */

const clip = (name) => `/bird/${name}.mp4`

/* How long without a click or typing before the bird dozes off. Hovering
   does not count. */
const SLEEP_AFTER = 2 * 60 * 1000
/* The invite bubble goes away by itself after this long. */
const INVITE_FOR = 60 * 1000

const contacts = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ayesha12/' },
  { label: 'ayeshakay786@gmail.com', href: 'mailto:ayeshakay786@gmail.com' },
]
const contactQuestion = 'How can I reach Ayesha?'
const asksForContact = /\b(contact|reach|e-?mail|linked ?in|get in touch|hire|message)\b/i

const answers = {
  'What is Ayesha doing now?': 'Ayesha has been a Senior Product Designer at Logitech since June 2026.',
  'What did Ayesha do at Napster?': 'Senior Product Designer working across AI, Web3D and XR, from October 2024 to August 2025.',
  'Is Ayesha open to new roles?': 'Yes, Ayesha is open to hearing about opportunities.',
  [contactQuestion]: 'You can reach Ayesha on LinkedIn or by email.',
}
const unknown = "Hmm, I couldn't find that one. Ayesha would be happy to answer it directly, on LinkedIn or by email."
const greeting = { text: "Hi! I can tell you about Ayesha's work." }

export default function ChatBird() {
  const [open, setOpen] = useState(false)
  const [asleep, setAsleep] = useState(false)
  const [messages, setMessages] = useState([greeting])
  const [draft, setDraft] = useState('')
  const [invite, setInvite] = useState(true)

  /* Two stacked videos: the next clip loads in the hidden one and fades in over
     the other, so there is never a blank or a jump between clips. */
  const screens = useRef([])
  const front = useRef(0)
  const latest = useRef(0)
  const log = useRef(null)
  const state = useRef('rest')
  const busy = useRef(false)
  const sleepTimer = useRef()
  const waits = useRef([])
  const missed = useRef(null)

  const show = (next, { file = next, loop = false, from = 0 } = {}) => {
    state.current = next
    setAsleep(next === 'sleeping')
    const index = 1 - front.current
    const bird = screens.current[index]
    const old = screens.current[front.current]
    const turn = ++latest.current
    bird.src = clip(file)
    bird.loop = loop
    bird.currentTime = from
    bird.play().then(() => {
      if (turn !== latest.current) return
      missed.current = null
      front.current = index
      old.style.zIndex = 0
      bird.style.transition = 'none'
      bird.style.opacity = 0
      bird.style.zIndex = 1
      bird.getBoundingClientRect()
      bird.style.transition = 'opacity 300ms ease'
      bird.style.opacity = 1
      old.pause()
    }).catch(() => {
      /* Browsers can refuse to start a video in a background tab. Keep the
         clip so it can be played when the visitor comes back. */
      if (turn === latest.current) missed.current = [next, { file, loop, from }]
    })
  }

  /* Let a looping clip finish its round, then hold its last frame. */
  const rest = () => {
    state.current = 'rest'
    screens.current[front.current].loop = false
  }

  const ended = (event) => {
    if (event.currentTarget !== screens.current[front.current]) return
    if (state.current === 'sleeping') show('sleeping', { file: 'snooze', loop: true })
    else state.current = 'rest'
  }

  const armSleep = () => {
    clearTimeout(sleepTimer.current)
    sleepTimer.current = setTimeout(() => {
      if (busy.current) armSleep()
      else show('sleeping')
    }, SLEEP_AFTER)
  }

  /* Any attention resets the timer; returns true if it had to wake the bird. */
  const poke = () => {
    armSleep()
    if (state.current !== 'sleeping') return false
    show('waking', { from: 1 })
    return true
  }

  useEffect(() => {
    armSleep()
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const hello = still ? undefined : setTimeout(() => { if (state.current === 'rest') show('hello') }, 800)
    const pending = waits.current
    return () => {
      clearTimeout(sleepTimer.current)
      clearTimeout(hello)
      pending.forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    const replay = () => { if (!document.hidden && missed.current) show(...missed.current) }
    document.addEventListener('visibilitychange', replay)
    return () => document.removeEventListener('visibilitychange', replay)
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => setInvite(false), INVITE_FOR)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight
  }, [messages, open])

  const say = (text, mine, links) => setMessages((all) => [...all, { text, mine, links }])

  const ask = (asked) => {
    if (busy.current) return
    poke()
    say(asked, true)
    const question = asksForContact.test(asked) ? contactQuestion : asked

    if (/\b(thanks?|thank you|love|awesome|amazing|great|cute)\b/i.test(question)) {
      say('Aw, thank you!')
      return show('excited')
    }
    if (/\b(bye|goodbye|see you)\b/i.test(question)) {
      say('Bye! Come back any time.')
      return show('goodbye')
    }

    busy.current = true
    show('thinking', { loop: true })
    waits.current.push(
      setTimeout(() => show('searching', { loop: true }), 1200),
      setTimeout(() => {
        busy.current = false
        armSleep()
        say(answers[question] ?? unknown, false, question === contactQuestion || !answers[question] ? contacts : undefined)
        if (answers[question]) rest()
        else show('confused')
      }, 2400),
    )
  }

  const toggle = (next) => {
    const woke = poke()
    setOpen(next)
    setInvite(false)
    if (busy.current || woke) return
    show(next ? 'hello' : 'goodbye')
  }

  const submit = (event) => {
    event.preventDefault()
    const question = draft.trim()
    if (!question || busy.current) return
    setDraft('')
    ask(question)
  }

  return (
    <div className="font-geist text-ink" onKeyDown={(e) => { if (e.key === 'Escape' && open) toggle(false) }}>
      {(asleep || invite) && !open && (
        <div className="fixed bottom-9 right-28 z-50 flex items-center gap-2 rounded-2xl rounded-br-sm border border-line bg-white px-3.5 py-2 text-sm shadow-md sm:bottom-12 sm:right-32">
          {asleep ? 'z z z' : "Ask me about Ayesha's work"}
          {!asleep && (
            <button type="button" onClick={() => setInvite(false)} aria-label="Dismiss message" className="-mr-1.5 cursor-pointer rounded-full px-1.5 text-muted hover:text-ink">✕</button>
          )}
        </div>
      )}

      {open && (
        <section aria-label="Chat" onPointerDown={poke} className="fixed bottom-28 right-4 z-50 flex h-[min(480px,calc(100dvh-140px))] w-[360px] max-w-[calc(100vw-32px)] flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-2xl sm:bottom-32 sm:right-6">
          <header className="flex justify-between border-b border-line px-4 py-3 text-sm">
            <strong>Ask about Ayesha’s work</strong>
            <button type="button" onClick={() => toggle(false)} aria-label="Close chat" className="cursor-pointer text-muted">✕</button>
          </header>
          <div ref={log} aria-live="polite" className="flex flex-1 flex-col gap-2.5 overflow-y-auto p-4 text-sm font-normal leading-snug">
            {messages.map((message, i) => (
              <p key={i} className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${message.mine ? 'self-end bg-[#e9e4fb]' : 'self-start bg-surface'}`}>
                {message.text}
                {message.links?.map((link) => (
                  <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="mt-1 block break-all underline">
                    {link.label}
                  </a>
                ))}
              </p>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5 px-4 pb-2.5">
            {Object.keys(answers).map((question) => (
              <button key={question} type="button" onClick={() => ask(question)} className="cursor-pointer rounded-full border border-line px-2.5 py-1.5 text-xs">
                {question}
              </button>
            ))}
          </div>
          <form onSubmit={submit} className="flex gap-2 border-t border-line p-3">
            <input value={draft} onChange={(e) => { setDraft(e.target.value); poke() }} aria-label="Your question" placeholder="Ask a question" className="min-w-0 flex-1 rounded-full border border-line px-3.5 py-2 text-sm" />
            <button type="submit" className="cursor-pointer rounded-full bg-ink px-4 text-sm text-white">Send</button>
          </form>
        </section>
      )}

      <button
        type="button"
        onClick={() => toggle(!open)}
        onMouseEnter={() => { if (state.current === 'sleeping') poke(); else if (state.current === 'rest') show('hello') }}
        aria-label={open ? 'Close chat' : 'Open chat'}
        aria-expanded={open}
        className="fixed bottom-4 right-4 z-50 size-20 cursor-pointer overflow-hidden rounded-full bg-[#d9d4d1] shadow-lg transition-transform hover:scale-105 motion-safe:animate-[birdie-float_3.6s_ease-in-out_infinite] sm:bottom-6 sm:right-6 sm:size-24"
      >
        <span className="relative isolate block size-full">
          {[0, 1].map((i) => (
            <video
              key={i}
              ref={(node) => { screens.current[i] = node }}
              poster={i === 0 ? '/bird/rest.jpg' : undefined}
              muted
              playsInline
              preload="none"
              onEnded={ended}
              className="absolute inset-0 size-full object-cover"
              style={{ opacity: i === 0 ? 1 : 0 }}
            />
          ))}
        </span>
      </button>
      <style>{'@keyframes birdie-float { 50% { translate: 0 -10px; } }'}</style>
    </div>
  )
}
