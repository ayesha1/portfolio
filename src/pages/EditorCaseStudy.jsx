import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import CustomCursor from '../components/CustomCursor'
import editorVideo from '../home-media/editor.mp4'
import editorPoster from '../home-media/editor-poster.jpg'
import lightDarkVideo from '../home-media/editor-light-dark.mp4'
import lightDarkPoster from '../home-media/editor-light-dark-poster.jpg'
import editorStore from '../home-media/editor-store.webp'
import editorLogo from '../home-media/editor-logo.png'

/* Same layout and type as the Napster Spaces case study. */

const ACCENT = '#000'

const tocItems = [
  { id: 'problem', label: 'Problem' },
  { id: 'solution', label: 'Solution' },
  { id: 'contribution', label: 'Contribution' },
  { id: 'outcome', label: 'Outcome' },
]

const contributions = [
  { name: 'Components', detail: 'Designed reusable components that are ready to pick up and ship.' },
  { name: 'Foundations', detail: 'Defined the type and color system, with light and dark themes.' },
  { name: 'Findability', detail: 'Structured the library to be easy to search, for people and for AI tools connected through MCP.' },
  { name: 'Storybook', detail: 'Integrated with Storybook, so developers can browse components where they work.' },
]

const paragraph = 'text-[15px] text-gray-500 leading-relaxed'
const frame = 'w-full overflow-hidden rounded-2xl border border-gray-200 bg-black'

function ContentSection({ id, eyebrow, title, children }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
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
      <p className="text-[11px] uppercase tracking-[0.2em] font-medium mb-3" style={{ color: ACCENT }}>{eyebrow}</p>
      <h2 className="font-serif text-3xl text-gray-900 leading-tight mb-6">{title}</h2>
      {children}
    </section>
  )
}

export default function EditorCaseStudy() {
  const navigate = useNavigate()
  const [activeSection, setActiveSection] = useState('problem')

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
        onClick={() => navigate('/')}
        aria-label="Back to work"
        className="fixed top-6 left-6 z-50 w-10 h-10 rounded-full bg-white/80 backdrop-blur-md flex items-center justify-center shadow-lg hover:bg-white"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#333" strokeWidth="2" strokeLinecap="round">
          <path d="M19 12H5M5 12l7-7M5 12l7 7" />
        </svg>
      </button>

      <header
        className="relative w-full h-[85vh] overflow-hidden bg-black"
        style={{ backgroundImage: 'radial-gradient(ellipse 80% 70% at 30% 20%, #2e2e33 0%, #121214 55%, #000 100%)' }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
          <div className="flex items-center gap-3 mb-6" style={{ animation: 'editorFade 0.8s ease-out 0.2s both' }}>
            <img src={editorLogo} alt="Napster" className="h-8 object-contain" />
            <span className="text-[13px] uppercase tracking-[0.3em] text-white/80 font-semibold">3D Studio</span>
          </div>
          <h1 className="font-serif text-4xl lg:text-6xl text-white leading-tight max-w-[820px] mb-6" style={{ animation: 'editorFade 0.8s ease-out 0.4s both' }}>
            <span className="block">3D World Editor</span>
            <span className="block">Design System.</span>
          </h1>
          <p className="text-[17px] text-white/75 max-w-[580px] leading-relaxed mb-10" style={{ animation: 'editorFade 0.8s ease-out 0.6s both' }}>
            A shared kit that lets developers grab and go, so new features ship without waiting on design.
          </p>
          <div className="flex gap-6 text-[13px] text-white/55 flex-wrap justify-center" style={{ animation: 'editorFade 0.8s ease-out 0.8s both' }}>
            <div><span className="uppercase tracking-wider text-white/35 mr-2">Company</span>Napster</div>
            <div><span className="uppercase tracking-wider text-white/35 mr-2">Year</span>2024</div>
            <div><span className="uppercase tracking-wider text-white/35 mr-2">Focus</span>Design Systems</div>
            <div><span className="uppercase tracking-wider text-white/35 mr-2">Product</span>3D World Editor</div>
          </div>
        </div>

        <style>{`
          @keyframes editorFade {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </header>

      <div className="max-w-[1200px] mr-auto ml-[max(24px,calc((100vw-1200px)*0.28))] px-6 lg:px-12 pt-24 pb-32 flex gap-16">
        <aside className="hidden lg:block sticky top-24 self-start w-[180px] flex-shrink-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-gray-400 font-medium mb-4">Contents</p>
          <ul className="space-y-2">
            {tocItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-[13px] transition-colors block py-1"
                  style={{
                    color: activeSection === item.id ? ACCENT : '#9ca3af',
                    fontWeight: activeSection === item.id ? 600 : 400,
                    borderLeft: activeSection === item.id ? `2px solid ${ACCENT}` : '2px solid transparent',
                    paddingLeft: '10px',
                  }}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>

        <main className="flex-1 min-w-0">
          <ContentSection id="problem" eyebrow="Problem" title="Design was becoming the bottleneck">
            <p className={`${paragraph} mb-8`}>
              Developers were shipping faster than designers could keep up, and design was becoming the bottleneck.
            </p>
            <video className={frame} src={editorVideo} poster={editorPoster} aria-label="Screen recording of the 3D world editor" autoPlay muted loop playsInline />
          </ContentSection>

          <ContentSection id="solution" eyebrow="Solution" title="Let developers grab and go">
            <p className={`${paragraph} mb-8`}>
              After launch, more and more people were using our products. Instead of designing every new feature from scratch, we turned what we already had into a design system developers could pull from directly.
            </p>
            <figure>
              <video className={frame} src={lightDarkVideo} poster={lightDarkPoster} aria-label="Screen recording of the Figma library switching the dashboard and editor between dark and light mode" controls autoPlay muted loop playsInline />
              <figcaption className="mt-3 text-[13px] text-gray-400">One library, two themes: switching the dashboard and editor between dark and light.</figcaption>
            </figure>
          </ContentSection>

          <ContentSection id="contribution" eyebrow="My contribution" title="From foundations to Storybook">
            <dl className="mb-8">
              {contributions.map((item) => (
                <div key={item.name} className="grid gap-1 border-b border-gray-100 py-4 first:pt-0 sm:grid-cols-4 sm:gap-4">
                  <dt className="text-[15px] font-medium text-gray-900 leading-relaxed">{item.name}</dt>
                  <dd className={`${paragraph} sm:col-span-3`}>{item.detail}</dd>
                </div>
              ))}
            </dl>
            <figure>
              <img src={editorStore} alt="3D world editor with a store scene, asset library and properties panel" className={frame} />
              <figcaption className="mt-3 text-[13px] text-gray-400">The editor: viewport, hierarchy, properties and asset library.</figcaption>
            </figure>
          </ContentSection>

          <ContentSection id="outcome" eyebrow="Outcome" title="Design to development in half the time">
            <p className={paragraph}>
              Design-to-development time was cut in half, and every feature became design-system ready. For simple tickets, developers could skip the design step entirely and build with components that were ready and easy to find.
            </p>
          </ContentSection>
        </main>
      </div>
    </div>
  )
}
