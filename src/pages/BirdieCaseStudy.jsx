import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import CustomCursor from '../components/CustomCursor'
import BirdieBubble from '../components/BirdieBubble'
import midjourney from '../home-media/birdie-midjourney.jpg'
import chatgpt from '../home-media/birdie-chatgpt.jpg'
import flow from '../home-media/birdie-flow.jpg'
import { videoPrompt } from './birdieVideoPrompt'
import states from '../home-media/birdie-states.mp4'
import chat from '../home-media/birdie-chat.mp4'
import helloState from '../home-media/birdie-state-hello.mp4'
import thinkingState from '../home-media/birdie-state-thinking.mp4'
import searchingState from '../home-media/birdie-state-searching.mp4'
import confusedState from '../home-media/birdie-state-confused.mp4'
import excitedState from '../home-media/birdie-state-excited.mp4'
import goodbyeState from '../home-media/birdie-state-goodbye.mp4'
import sleepingState from '../home-media/birdie-state-sleeping.mp4'
import wakingState from '../home-media/birdie-state-waking.mp4'

/* Same layout and type as the other case studies. */

const tocItems = [
  { id: 'idea', label: 'Idea' },
  { id: 'character', label: 'Character' },
  { id: 'emotions', label: 'Emotions' },
  { id: 'animation', label: 'Animation' },
  { id: 'states', label: 'States' },
  { id: 'glitch', label: 'Fixing the glitch' },
  { id: 'interaction', label: 'Interaction' },
  { id: 'knowledge', label: 'Knowledge' },
  { id: 'next', label: 'What’s next' },
]

const tools = [
  { name: 'ChatGPT', use: 'Worked out the character prompt for Midjourney, then listed the emotions and interaction states.' },
  { name: 'Midjourney', use: 'Generated the bird from the prompt and explored variations until one felt right.' },
  { name: 'Google Flow', use: 'Animated the Midjourney image into one clip for each state.' },
  { name: 'Claude', use: 'Planned the chatbot, built it into this site with React, and traced and fixed the glitch between animations.' },
]

const pipeline = [
  { tool: 'ChatGPT', job: 'Wrote the character prompt' },
  { tool: 'Midjourney', job: 'Designed the bird' },
  { tool: 'ChatGPT', job: 'Listed the emotions' },
  { tool: 'Google Flow', job: 'Animated each state' },
  { tool: 'React', job: 'Put it on the site' },
]

const prompt = [
  'A cute, futuristic AI companion character in the form of a tiny bird. Inspired by the playful, expressive personality of a modern AI mascot. The bird has a soft, rounded silhouette, oversized expressive eyes, a tiny beak, chubby cheeks, and small delicate wings. Its body features smooth, glossy, soft-touch materials with subtle iridescent pastel gradients of lavender, baby pink, and powder blue.',
  'Minimal, sophisticated 3D character design, charming facial expressions, friendly and intelligent personality, slightly whimsical, adorable proportions, premium product mascot aesthetic. Soft studio lighting, subtle reflections, clean neutral background, beautifully rendered, high-end 3D animation quality. Full character visible.',
]

const emotions = [
  { trigger: 'Page loads, hover, or chat opens', state: 'Hello', plays: 'Once' },
  { trigger: 'A question is sent', state: 'Thinking, then searching', plays: 'Loop' },
  { trigger: 'No answer is found', state: 'Confused', plays: 'Once' },
  { trigger: 'Thanks or a compliment', state: 'Excited', plays: 'Once' },
  { trigger: 'Chat closes, or “bye”', state: 'Goodbye', plays: 'Once' },
  { trigger: '2 minutes without a click or typing', state: 'Falls asleep', plays: 'Loop' },
  { trigger: 'Hover or click while asleep', state: 'Wakes up', plays: 'Once' },
]

/* Measured from the clips: how different each one's last frame is from the
   resting still (average pixel difference, 0 is identical). */
const gaps = [
  { clip: 'Waking', gap: 17.4 },
  { clip: 'Hello', gap: 11.3 },
  { clip: 'Sleeping', gap: 8.9 },
  { clip: 'Excited', gap: 6.9 },
  { clip: 'Thinking', gap: 3.9 },
  { clip: 'Confused', gap: 3.8 },
  { clip: 'Goodbye', gap: 1.3 },
  { clip: 'Searching', gap: 1.1 },
]

const fixes = [
  { problem: 'The bird snapped back to the resting still when a clip ended', fix: 'It holds the last pose' },
  { problem: 'Switching clips flashed blank or cut mid-movement', fix: 'Two stacked videos, fading over 300ms' },
  { problem: 'Thinking and sleeping jumped when they looped', fix: 'They play forwards, then backwards' },
  { problem: 'Searching was cut off when the answer arrived', fix: 'The movement finishes before resting' },
]

const clips = [
  { name: 'Hello', when: 'Page load, hover, chat opens', src: helloState },
  { name: 'Thinking', when: 'A question is sent', src: thinkingState },
  { name: 'Searching', when: 'Looking for the answer', src: searchingState },
  { name: 'Confused', when: 'No answer found', src: confusedState },
  { name: 'Excited', when: 'Thanks or a compliment', src: excitedState },
  { name: 'Goodbye', when: 'Chat closes', src: goodbyeState },
  { name: 'Falling asleep', when: '2 minutes left alone', src: sleepingState },
  { name: 'Waking up', when: 'Hover or click', src: wakingState },
]

const knowledge = [
  { heading: 'How to answer', lines: ['Speak about Ayesha, not as her', 'Use only what is written here', 'Never round or invent numbers', 'Decline salary and unreleased work'] },
  { heading: 'About', lines: ['Current role and experience', 'Open to new roles'] },
  { heading: 'Projects', lines: ['Role, problem, work and results', 'Concepts are labelled as concepts'] },
  { heading: 'How Ayesha works', lines: ['Design pipeline', 'Tools'] },
  { heading: 'Contact', lines: ['LinkedIn and email'] },
  { heading: 'Test questions', lines: ['What a good answer looks like'] },
]

const paragraph = 'text-[15px] text-gray-500 leading-relaxed'
const frame = 'w-full overflow-hidden rounded-2xl border border-gray-200'
const caption = 'mt-3 text-[13px] text-gray-400'
const node = 'rounded-xl border border-gray-200 bg-white px-4 py-3 text-center text-[13px] text-gray-700'
const soft = 'rounded-xl border border-[#d9d0f5] bg-[#f3f0fd] px-4 py-3 text-center text-[13px] text-gray-800'

function Arrow({ label }) {
  return (
    <div className="flex flex-col items-center py-1 text-gray-300">
      {label && <span className="text-[11px] text-gray-400">{label}</span>}
      <span aria-hidden="true">↓</span>
    </div>
  )
}

function InteractionChart() {
  return (
    <figure>
      <div className="rounded-2xl bg-gray-50 p-5 sm:p-8">
        <div className={node}>Visitor hovers or clicks the bird<br /><span className="text-gray-400">It waves</span></div>
        <Arrow />
        <div className={node}>They ask a question or pick a suggestion</div>
        <Arrow />
        <div className="grid gap-2 sm:grid-cols-3">
          <div className={soft}>Thanks or praise<br /><span className="text-gray-500">Excited reply</span></div>
          <div className={soft}>Goodbye<br /><span className="text-gray-500">Waves goodbye</span></div>
          <div className={soft}>Anything else<br /><span className="text-gray-500">Thinks, then searches</span></div>
        </div>
        <Arrow label="anything else" />
        <div className={`${node} font-medium`}>Is there an answer?</div>
        <Arrow />
        <div className="grid gap-2 sm:grid-cols-2">
          <div className={soft}>Yes<br /><span className="text-gray-500">Answers, then settles</span></div>
          <div className={soft}>No<br /><span className="text-gray-500">Confused, offers LinkedIn and email</span></div>
        </div>
      </div>
      <figcaption className={caption}>What happens between a hover and an answer.</figcaption>
    </figure>
  )
}

function SleepChart() {
  return (
    <figure className="mt-8">
      <div className="flex flex-col items-stretch gap-2 rounded-2xl bg-gray-50 p-5 text-[13px] sm:flex-row sm:items-center">
        <div className={`${node} flex-1`}>Resting</div>
        <span className="text-center text-gray-400">2 min →</span>
        <div className={`${soft} flex-1`}>Asleep, z z z</div>
        <span className="text-center text-gray-400">hover →</span>
        <div className={`${soft} flex-1`}>Wakes up</div>
        <span className="text-center text-gray-400">→</span>
        <div className={`${node} flex-1`}>Resting</div>
      </div>
      <figcaption className={caption}>The sleep cycle.</figcaption>
    </figure>
  )
}

function CopyButton({ text }) {
  const [status, setStatus] = useState('Copy prompt')

  useEffect(() => {
    if (status === 'Copy prompt') return undefined
    const timer = setTimeout(() => setStatus('Copy prompt'), 2000)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setStatus('Copied')
    } catch {
      /* Some browsers block the clipboard API, so copy from a hidden field. */
      const field = document.createElement('textarea')
      field.value = text
      field.style.position = 'fixed'
      field.style.opacity = '0'
      document.body.appendChild(field)
      field.select()
      const copied = document.execCommand('copy')
      field.remove()
      setStatus(copied ? 'Copied' : 'Copy failed')
    }
  }

  return (
    <button type="button" onClick={copy} aria-label="Copy prompt" title={status} className="flex h-8 min-w-8 items-center justify-center rounded-full border border-gray-200 bg-white px-2 text-[12px] text-gray-600 hover:text-gray-900">
      {status === 'Copy failed' ? status : (
        <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          {status === 'Copied' ? (
            <path d="M20 6 9 17l-5-5" />
          ) : (
            <>
              <rect x="9" y="9" width="12" height="12" rx="2" />
              <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
            </>
          )}
        </svg>
      )}
      <span className="sr-only" aria-live="polite">{status === 'Copied' ? 'Copied' : ''}</span>
    </button>
  )
}

function ContentSection({ id, eyebrow, title, children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.05 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id={id}
      ref={ref}
      className="mb-24 scroll-mt-24"
      style={{ opacity: visible ? 1 : 0, transform: visible ? 'none' : 'translateY(24px)', transition: 'opacity 0.7s ease, transform 0.7s ease' }}
    >
      <p className="text-[11px] uppercase tracking-[0.2em] font-medium mb-3 text-black">{eyebrow}</p>
      <h2 className="font-serif text-3xl text-gray-900 leading-tight mb-6">{title}</h2>
      {children}
    </section>
  )
}

export default function BirdieCaseStudy() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('idea')

  useEffect(() => {
    window.scrollTo(0, 0)
    const onScroll = () => {
      for (const item of tocItems) {
        const rect = document.getElementById(item.id)?.getBoundingClientRect()
        if (rect && rect.top < window.innerHeight * 0.4 && rect.bottom > 0) setActiveSection(item.id)
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="min-h-screen bg-white" style={{ overflowX: 'clip' }}>
      <CustomCursor />

      <button
        onClick={() => navigate('/#case-birdie')}
        aria-label="Back to work"
        className="fixed top-6 left-6 z-50 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg hover:bg-white"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round">
          <path d="M19 12H5M5 12l7-7M5 12l7 7" />
        </svg>
      </button>

      <header
        className="relative flex min-h-[85vh] w-full flex-col items-center justify-center px-8 py-20 text-center"
        style={{ backgroundImage: 'radial-gradient(ellipse 80% 70% at 30% 20%, #ece7fb 0%, #f7eef4 55%, #eef3fb 100%)' }}
      >
        <BirdieBubble className="mb-10 w-44 sm:w-56" />
        <h1 className="font-serif text-4xl lg:text-6xl text-gray-900 leading-tight mb-6">Birdie, a chatbot companion</h1>
        <p className="text-[17px] text-gray-600 max-w-[580px] leading-relaxed mb-10">
          A small companion that sits in the corner of this portfolio and reacts while you ask about my work.
        </p>
        <div className="flex gap-6 text-[13px] text-gray-600 flex-wrap justify-center">
          <div><span className="uppercase tracking-wider text-gray-400 mr-2">Type</span>Personal project</div>
          <div><span className="uppercase tracking-wider text-gray-400 mr-2">Year</span>2026</div>
          <div><span className="uppercase tracking-wider text-gray-400 mr-2">Status</span>Scripted prototype</div>
          <div><span className="uppercase tracking-wider text-gray-400 mr-2">Tools</span>ChatGPT, Midjourney, Google Flow, Claude</div>
        </div>
      </header>

      <div className="max-w-[1200px] mr-auto ml-[max(24px,calc((100vw-1200px)*0.28))] pr-6 lg:px-12 pt-24 pb-32 flex gap-16">
        <aside className="hidden lg:block sticky top-24 self-start w-[180px] flex-shrink-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium mb-4">Contents</p>
          <ul className="space-y-2">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`block border-l-2 py-1 pl-2.5 text-[13px] ${activeSection === item.id ? 'border-black font-semibold text-black' : 'border-transparent text-gray-400'}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <main className="flex-1 min-w-0 max-w-[760px]">
          <ContentSection id="idea" eyebrow="Idea" title="A portfolio you can ask">
            <p className={`${paragraph} mb-8`}>
              Visitors skim. I wanted a quick way for them to ask a question, with a character that shows what is happening without extra text.
            </p>
            <h3 className="text-[16px] font-semibold text-gray-800 mb-2">Tools and how I used them</h3>
            <dl className="mb-10">
              {tools.map((tool) => (
                <div key={tool.name} className="grid gap-1 border-b border-gray-100 py-4 sm:grid-cols-4 sm:gap-4">
                  <dt className="text-[15px] font-medium text-gray-900 leading-relaxed">{tool.name}</dt>
                  <dd className={`${paragraph} sm:col-span-3`}>{tool.use}</dd>
                </div>
              ))}
            </dl>
            <ol className="flex flex-col items-stretch gap-1 sm:flex-row">
              {pipeline.map((step, i) => (
                <li key={step.job} className="flex flex-col items-center gap-1 sm:flex-1 sm:flex-row">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-gray-300">
                      <span className="sm:hidden">↓</span>
                      <span className="hidden sm:inline">→</span>
                    </span>
                  )}
                  <div className={`${node} flex w-full flex-col justify-center self-stretch !px-2 sm:flex-1`}>
                    <p className="text-[14px] font-medium text-gray-900">{step.tool}</p>
                    <p className="mt-1 text-[12px] leading-snug text-gray-500">{step.job}</p>
                  </div>
                </li>
              ))}
            </ol>
          </ContentSection>

          <ContentSection id="character" eyebrow="Character" title="From a prompt to a bird">
            <p className={`${paragraph} mb-6`}>I worked out the prompt with ChatGPT, then ran it in Midjourney.</p>
            <blockquote className="mb-8 space-y-3 rounded-2xl bg-gray-50 p-6 text-[13px] leading-relaxed text-gray-600">
              {prompt.map((part) => <p key={part}>{part}</p>)}
              <div className="flex justify-end">
                <CopyButton text={prompt.join('\n\n')} />
              </div>
            </blockquote>
            <figure>
              <img src={midjourney} alt="Midjourney results: several iridescent pastel bird characters next to the prompt" className={frame} />
              <figcaption className={caption}>Midjourney explorations. The round one with the pink cheeks became Birdie.</figcaption>
            </figure>
          </ContentSection>

          <ContentSection id="emotions" eyebrow="Emotions" title="Every moment gets a reaction">
            <p className={`${paragraph} mb-8`}>
              ChatGPT suggested a set of interaction states. I used it as a starting list, then tied reactions to things a visitor actually does. To create the videos, I used the Midjourney image of the bird and generated each emotion in Google Flow.
            </p>
            <figure className="mb-8">
              <img src={chatgpt} alt="ChatGPT table mapping interface states such as idle, thinking and goodbye to bird behaviour" className={frame} />
              <figcaption className={caption}>The suggested states.</figcaption>
            </figure>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-[13px]">
                <thead>
                  <tr className="border-b border-gray-200 text-[11px] uppercase tracking-wider text-gray-400">
                    <th className="py-2 pr-4 font-medium">When</th>
                    <th className="py-2 pr-4 font-medium">Birdie</th>
                    <th className="py-2 font-medium">Plays</th>
                  </tr>
                </thead>
                <tbody>
                  {emotions.map((row) => (
                    <tr key={row.state} className="border-b border-gray-100">
                      <td className="py-3 pr-4 text-gray-500">{row.trigger}</td>
                      <td className="py-3 pr-4 font-medium text-gray-900">{row.state}</td>
                      <td className="py-3 text-gray-500">{row.plays}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className={`${paragraph} mt-6`}>Emotions are set by simple rules: what the visitor does, a few keywords, and a timer.</p>
          </ContentSection>

          <ContentSection id="animation" eyebrow="Animation" title="Bringing the states to life">
            <p className={`${paragraph} mb-8`}>
              I animated the Midjourney image in Google Flow, one clip per state. Asking for the first and last frames to match let each reaction return to where it started.
            </p>
            <h3 className="font-medium text-gray-900 mb-3">The video prompt, summarized</h3>
            <ul className={`${paragraph} list-disc pl-5 mb-6`}>
              <li><strong>Camera:</strong> completely stationary, with no zooming, panning, tilting, rotating or cuts. Same angle and distance, bird centered.</li>
              <li><strong>Movement:</strong> small, eased gestures from the eyes, beak and wings, with the head and body nearly still.</li>
              <li><strong>Consistency:</strong> the same character, colors, lighting and background in every clip.</li>
              <li><strong>Looping:</strong> 1–3 seconds, starting from the reference image and ending on a matching frame.</li>
            </ul>
            <p className={`${paragraph} mb-8`}>
              I had to experiment a little to make sure the bird fit inside a floating bubble.
            </p>
            <div className="mb-3 flex items-center justify-between gap-4">
              <h3 className="font-medium text-gray-900">The full video prompt (state: goodbye)</h3>
              <CopyButton text={videoPrompt} />
            </div>
            <blockquote tabIndex={0} className="mb-8 max-h-80 overflow-y-auto whitespace-pre-line rounded-2xl bg-gray-50 p-6 text-[13px] leading-relaxed text-gray-600">
              {videoPrompt.split('**').map((part, i) => (i % 2 ? <strong key={i} className="text-gray-900">{part}</strong> : part))}
            </blockquote>
            <figure className="mb-8">
              <img src={flow} alt="Google Flow project with bird video clips and the prompt for the falling asleep state" className={frame} />
              <figcaption className={caption}>Generating the states in Google Flow.</figcaption>
            </figure>
          </ContentSection>

          <ContentSection id="states" eyebrow="States" title="Every emotion">
            <ul className="grid gap-x-3 gap-y-6 sm:grid-cols-2">
              {clips.map((clip) => (
                <li key={clip.name}>
                  <video className="aspect-video w-full rounded-2xl bg-[#d9d4d1]" src={clip.src} aria-label={`Birdie: ${clip.name}`} autoPlay muted loop playsInline />
                  <p className="mt-2 text-[13px] font-medium text-gray-900">{clip.name}</p>
                  <p className="text-[12px] leading-snug text-gray-400">{clip.when}</p>
                </li>
              ))}
            </ul>
          </ContentSection>

          <ContentSection id="glitch" eyebrow="Debugging with Claude" title="Fixing the glitch between animations">
            <p className={`${paragraph} mb-4`}>
              The bird glitched in the middle of its animations. I recorded it and asked Claude to fix it.
            </p>
            <figure className="mb-8">
              <video className="mx-auto w-full max-w-[360px] rounded-2xl border border-gray-200" src={states} aria-label="Screen recording of the glitch: the bird's circle flashes blank between animations" autoPlay muted loop playsInline controls />
              <figcaption className={`${caption} text-center`}>The glitch, before the fix. Watch for the blank circle as one animation changes to the next.</figcaption>
            </figure>
            <p className={`${paragraph} mb-8`}>
              Claude compared the clips frame by frame and traced the jumps mostly to how they were joined. Many ended in a different pose from where the next one started, and swapping clips could leave the circle empty for a moment.
            </p>
            <figure className="mb-8">
              <ul className="space-y-2 rounded-2xl bg-gray-50 p-5 text-[12px]">
                {gaps.map((row) => (
                  <li key={row.clip} className="flex items-center gap-3">
                    <span className="w-20 flex-shrink-0 text-gray-500">{row.clip}</span>
                    <span className="h-3 rounded-full bg-[#b7a6ec]" style={{ width: `${(row.gap / 17.4) * 70}%` }} />
                    <span className="text-gray-700">{row.gap}</span>
                  </li>
                ))}
              </ul>
              <figcaption className={caption}>How far each clip’s last frame was from the resting pose. Higher means a bigger snap.</figcaption>
            </figure>
            <dl>
              {fixes.map((row) => (
                <div key={row.fix} className="grid gap-1 border-b border-gray-100 py-4 sm:grid-cols-2 sm:gap-6">
                  <dt className={paragraph}>{row.problem}</dt>
                  <dd className="text-[15px] font-medium leading-relaxed text-gray-900">{row.fix}</dd>
                </div>
              ))}
            </dl>
          </ContentSection>

          <ContentSection id="interaction" eyebrow="Interaction" title="How a conversation goes">
            <InteractionChart />
            <SleepChart />
            <figure className="mt-8">
              <video className="mx-auto w-full max-w-[360px] rounded-2xl border border-gray-200" src={chat} aria-label="Recording of the chat panel answering questions while Birdie reacts" autoPlay muted loop playsInline />
              <figcaption className={`${caption} text-center`}>An early prototype of the chat.</figcaption>
            </figure>
          </ContentSection>

          <ContentSection id="knowledge" eyebrow="Knowledge" title="One document, plain language">
            <p className={`${paragraph} mb-8`}>
              Before connecting any AI, I wrote down what Birdie is allowed to know in a single file, knowledge.md. This is a light version of it.
            </p>
            <div className="overflow-hidden rounded-2xl border border-gray-200">
              <p className="border-b border-gray-200 bg-gray-50 px-5 py-2.5 font-mono text-[12px] text-gray-500">knowledge.md</p>
              <div className="grid gap-x-8 gap-y-6 p-5 font-mono text-[12px] leading-relaxed sm:grid-cols-2">
                {knowledge.map((block) => (
                  <div key={block.heading}>
                    <p className="font-semibold text-gray-900">## {block.heading}</p>
                    <ul className="mt-1 text-gray-500">
                      {block.lines.map((line) => <li key={line}>- {line}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </ContentSection>

          <ContentSection id="next" eyebrow="What’s next" title="Giving Birdie a brain">
            <p className={paragraph}>
              Today Birdie’s answers are scripted. Next is connecting it to an AI model that reads knowledge.md through a small server function, with rate limits, and testing it against the questions in the file. I also want idle and talking clips.
            </p>
          </ContentSection>
        </main>
      </div>
    </div>
  )
}
