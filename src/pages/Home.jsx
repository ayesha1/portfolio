import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import CustomCursor from '../components/CustomCursor'
import SiteHeader from '../components/SiteHeader'
import WorkCard from '../components/WorkCard'
import BirdieBubble from '../components/BirdieBubble'
import ScaledStage from '../components/ScaledStage'
import ViewerPrototype from '../components/ViewerPrototype'
import ChatbotDemo from '../components/ChatbotDemo'
import VRIScreen from '../components/VRIScreen'
import agentConfig from '../home-media/agent-config.png'
import forma from '../home-media/forma-landing.png'
import editorVideo from '../home-media/editor.mp4'
import editorPoster from '../home-media/editor-poster.jpg'
import sidekickVideo from '../home-media/sidekick.mp4'
import sidekickPoster from '../home-media/sidekick-poster.jpg'

const filters = ['AI', 'B2B', 'Platform', 'Design Systems', '0→1', 'Consumer', 'Health Tech', '3D / XR']

const narrow = { width: 556.66, height: 695.82 }
const wide = { width: 1123.33, height: 695.82 }

/* Shared sizes inside those frames: phones are about 520px tall and desktop
   screens 500px tall, so neighbouring cards look alike. */

/* For demos that should only start once their card scrolls into view. */
function useInView() {
  const [node, setNode] = useState(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.3 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [node])

  return [setNode, visible]
}

function TelusMedia({ onOpen }) {
  const [setNode, visible] = useInView()

  return (
    <div ref={setNode} className="absolute inset-0" data-interactive onClick={onOpen}>
      <ScaledStage {...narrow}>
        <div className="absolute left-[138px] top-[88px]" data-interactive="false" onClick={(e) => e.stopPropagation()}>
          <ChatbotDemo isVisible={visible} />
        </div>
      </ScaledStage>
    </div>
  )
}

/* The working Spaces prototype, opened on its dashboard. It is laid out at
   desktop size and scaled into the slot the screenshot had, which stays
   underneath as the placeholder while it loads. */
function SpacesMedia({ onOpen }) {
  return (
    <div className="absolute inset-0" data-interactive onClick={onOpen}>
      <ScaledStage {...wide}>
        <div className="absolute left-[118px] top-[97px] h-[502px] w-[888px] overflow-hidden rounded-lg" data-interactive="false" onClick={(e) => e.stopPropagation()}>
          <img src={agentConfig} alt="" className="absolute inset-0 size-full object-cover" />
          <iframe
            src="/spaces/index.html?embed"
            title="Napster Spaces prototype"
            loading="lazy"
            onMouseEnter={() => window.dispatchEvent(new Event('custom-cursor-hide'))}
            onMouseLeave={() => window.dispatchEvent(new Event('custom-cursor-show'))}
            className="absolute left-0 top-0 h-[814px] w-[1440px] max-w-none origin-top-left border-0"
            style={{ transform: `scale(${888 / 1440})` }}
          />
        </div>
      </ScaledStage>
    </div>
  )
}

/* The working Viewer prototype. Clicks on the phone stay in the phone;
   clicks on the card around it open the case study. */
function ViewerMedia({ onOpen }) {
  return (
    <div className="absolute inset-0" data-interactive onClick={onOpen}>
      <ScaledStage {...narrow}>
        <div className="flex h-full items-center justify-center font-sans font-normal">
          <div className="scale-[0.81]" data-interactive="false" onClick={(e) => e.stopPropagation()}>
            <ViewerPrototype />
          </div>
        </div>
      </ScaledStage>
    </div>
  )
}

/* The Sonaphi voice-recording demo from the previous homepage. */
function SonaphiMedia({ onOpen }) {
  const [setNode, visible] = useInView()

  return (
    <div ref={setNode} className="absolute inset-0" data-interactive onClick={onOpen}>
      <ScaledStage {...narrow}>
        <div className="flex h-full items-center justify-center font-sans font-normal">
          <div className="scale-[0.9]" data-interactive="false" onClick={(e) => e.stopPropagation()}>
            <VRIScreen isVisible={visible} />
          </div>
        </div>
      </ScaledStage>
    </div>
  )
}

/* A screen recording, shown whole and centred in its card. */
function VideoMedia({ frame, src, poster, label, className }) {
  return (
    <ScaledStage {...frame}>
      <div className="flex h-full items-center justify-center">
        <video
          src={src}
          poster={poster}
          aria-label={label}
          autoPlay
          muted
          loop
          playsInline
          className={`rounded-lg ${className}`}
        />
      </div>
    </ScaledStage>
  )
}

export default function Home() {
  const location = useLocation()
  const navigate = useNavigate()
  const [filter, setFilter] = useState('All')
  const card = (...tags) => ({
    tags,
    hidden: filter !== 'All' && !tags.includes(filter),
    stretch: filter === 'All',
  })

  /* Case study "back" buttons return to /#case-…, so scroll to that card. */
  useEffect(() => {
    if (location.hash) {
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView())
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [location])

  return (
    <div className="min-h-screen bg-white px-4 py-2.5 font-geist font-medium text-ink">
      <CustomCursor />
      <SiteHeader />

      <main>
        <h1 className="pt-24 text-xl font-medium tracking-[-0.68px] sm:pt-[148px] sm:text-intro">
          <span className="block text-muted">Senior Product Designer at Logitech.</span>
          <span className="block">Nine years of experience in Design + Shipping.</span>
          <span className="block">Curious by default. Rigorous by design.</span>
        </h1>

        <section aria-label="Selected work" className="mt-2 p-4">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-label font-normal uppercase text-muted">
            <div className="flex justify-between gap-6 lg:w-1/6 lg:min-w-56">
              <h2 className="whitespace-nowrap">Selected work</h2>
              <p className="whitespace-nowrap">21&apos; – 26&apos;</p>
            </div>
            <label className="flex items-center gap-2">
              Filter
              {/* The pill hugs the chosen value; the real select lies invisibly on top. */}
              <span className="relative flex">
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="peer absolute inset-0 size-full appearance-none opacity-0"
                >
                  <option value="All">All work</option>
                  {filters.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
                <span aria-hidden="true" className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-surface py-1 pl-4 pr-3 text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-ink">
                  {filter === 'All' ? 'All work' : filter}
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 1l4 4 4-4" />
                  </svg>
                </span>
              </span>
            </label>
          </div>

          <div className="mt-2 grid grid-cols-1 gap-x-2 gap-y-10 lg:grid-flow-row-dense lg:grid-cols-12 lg:gap-y-16">
            <WorkCard id="case-spaces" size="wide" {...card('AI', 'B2B', 'Platform')} title="Designing an early agentic commerce" client="Napster 2025" to="/case-study/spaces" interactive>
              <SpacesMedia onOpen={() => navigate('/case-study/spaces')} />
            </WorkCard>
            <WorkCard id="case-viewer" size="narrow" {...card('Consumer', '3D / XR')} title="A Canvas for Immersive Brand Storytelling" client="Napster 2025" to="/case-study/viewer" interactive>
              <ViewerMedia onOpen={() => navigate('/case-study/viewer')} />
            </WorkCard>

            <WorkCard id="case-telus" size="narrow" {...card('AI', 'Consumer')} title="Designing for the Future of Telecom" client="Thoughtworks, Google x Telus 2021" to="/case-study/telus" interactive>
              <TelusMedia onOpen={() => navigate('/case-study/telus')} />
            </WorkCard>
            <WorkCard size="wide" {...card('AI', 'Consumer')} title="AI Virtual Co-host for streaming using Vision, NVIDIA and Inworld AI" client="Logitech 2026" href="https://www.youtube.com/watch?v=6nJQ91-a0IY&t=1s">
              <VideoMedia frame={wide} src={sidekickVideo} poster={sidekickPoster} label="Screen recording of Sidekick in Streamlabs Desktop" className="w-[833px]" />
            </WorkCard>

            <WorkCard id="case-birdie" size="wide" {...card('AI', '0→1', '3D / XR')} title="Birdie, a chatbot companion" client="Personal Project 2026" to="/case-study/birdie">
              <ScaledStage {...wide}>
                <div className="flex h-full items-center justify-center">
                  <BirdieBubble className="w-[260px]" />
                </div>
              </ScaledStage>
            </WorkCard>
            <WorkCard size="narrow" {...card('AI', '0→1')} title="Fine-tuning AI images, not starting over" client="Forma, Personal Project 2025" href="https://www.youtube.com/watch?v=bZqROSbOVIM">
              <ScaledStage {...narrow}>
                <div className="flex h-full items-center justify-center">
                  <img src={forma} alt="" className="w-[410px] rounded-lg" />
                </div>
              </ScaledStage>
            </WorkCard>

            <WorkCard id="case-sonaphi" size="narrow" {...card('AI', 'Health Tech', '0→1')} title="Research App that Powers AI COVID-19 Testing" client="Sonaphi 2021" to="/case-study/sonaphi" interactive>
              <SonaphiMedia onOpen={() => navigate('/case-study/sonaphi')} />
            </WorkCard>
            <WorkCard size="wide" {...card('Platform', 'Design Systems', '3D / XR')} title="3D World Editor Design System" client="Napster 2024" to="/case-study/editor">
              <VideoMedia frame={wide} src={editorVideo} poster={editorPoster} label="Screen recording of the 3D world editor" className="w-[833px]" />
            </WorkCard>
          </div>
        </section>
      </main>
    </div>
  )
}
