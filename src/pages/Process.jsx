import { useEffect, useRef, useState } from 'react'
import CustomCursor from '../components/CustomCursor'
import SiteHeader from '../components/SiteHeader'
import head from '../home-media/process/head.png'
import pm from '../home-media/process/pm.png'
import windowControls from '../home-media/process/window.svg'
import folder from '../home-media/process/folder.svg'

const STEP_MS = 800
const HOLD_MS = 4000

/* `waiting` marks a step that hasn't happened yet, so it keeps spinning. */
const pipelines = [
  {
    title: 'At Work',
    directory: 'updates or new-feature',
    command: './design-pipeline new-epic',
    name: 'Design Pipeline',
    summary: 'From new epic to developer handoff, with AI in the loop.',
    steps: [
      { label: 'setup', details: ['repo · tools · agent skills'] },
      { label: 'design system', details: ['company ds · spacing · prod ver', '+ custom components'] },
      { label: 'page layouts', details: ['12 ready to reuse'] },
      { label: 'problem', details: ["who it's for · what's broken · success metric"] },
      { label: 'research', details: ['core users · drop-off data · competitors'] },
      { label: 'requirements', details: ['7 challenged · approved by PM'] },
      { label: 'prototype', details: ['done from requirements'] },
      { label: 'user test', details: ['quick changes: PM only', 'large projects: 10–100 users'] },
      { label: 'auto-review', details: ['3 rounds · 32 issues · all fixed'] },
      { label: 'head of design', details: ['eye check · approved'], portrait: head },
      { label: 'pm', details: ['eye check · approved'], portrait: pm },
      { label: 'fix', details: ['12 comments resolved'] },
      { label: 'edge cases', details: ['empty · error · loading · accessibility'] },
      { label: 'final approval', details: ['sent to PM · approved'] },
      { label: 'sent to dev', details: ['backend integration only'] },
      { label: 'measure', details: ['common user growth · drop-off rates · heatmaps'] },
    ],
  },
  {
    title: 'Personal Use',
    directory: '~/my-ios-app',
    command: './design-pipeline new-ios-app',
    name: 'iOS App (personal project)',
    summary: 'From idea to TestFlight, with agents doing the research.',
    steps: [
      { label: 'idea', details: ['problem · who it is for'] },
      { label: 'research', details: ['garcia · user pain points', '+ real complaints and reviews'] },
      { label: 'patterns', details: ['sharpay · mobbin mcp'] },
      { label: 'prototype', details: ['claude · codex'] },
      { label: 'testflight', details: ['testing on real devices'] },
      { label: 'fix', details: ['feedback from testers'] },
      { label: 'launch', details: ['app store · coming soon'], waiting: true },
    ],
  },
]

function Spinner({ size }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" fill="none" className="animate-spin">
      <path d="M7 1.5A5.5 5.5 0 1 1 1.5 7" stroke="#B7B7B7" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

/* Pending (gray), active (spinner) or done (green). Reviewers keep their
   portrait, with the spinner around it and the state on its badge. */
function Status({ state, portrait }) {
  if (portrait) {
    return (
      <span className="relative block size-5">
        <img src={portrait} alt="" className={`size-5 rounded-full object-cover transition-opacity duration-300 ${state === 'pending' ? 'opacity-60' : ''}`} />
        {state === 'active' && <span className="absolute -left-0.5 -top-0.5"><Spinner size={24} /></span>}
        <span className={`absolute left-4 top-3.5 size-[7px] rounded-full border-[1.5px] border-[#0f1213] transition-colors duration-300 ${state === 'done' ? 'bg-[#5fba42]' : 'bg-[#343434]'}`} />
      </span>
    )
  }
  return (
    <span className="relative block h-5 w-2.5">
      {state === 'active' ? (
        <span className="absolute -left-0.5 top-[3px]"><Spinner size={14} /></span>
      ) : (
        <span className={`absolute left-px top-1.5 size-2 rounded-full transition-colors duration-300 ${state === 'done' ? 'bg-[#5fba42]' : 'scale-90 bg-[#343434]'}`} />
      )}
    </span>
  )
}

/* Walks through the steps one at a time while on screen, then starts over. */
function useSteps(steps) {
  const ref = useRef(null)
  const [step, setStep] = useState(0)
  const [visible, setVisible] = useState(false)
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const waitingAt = steps.findIndex((s) => s.waiting)
  const end = waitingAt === -1 ? steps.length : waitingAt

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.2 })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (still || !visible) return undefined
    const done = step >= end
    const timer = setTimeout(() => setStep(done ? 0 : step + 1), done ? HOLD_MS : STEP_MS)
    return () => clearTimeout(timer)
  }, [step, end, still, visible])

  return [ref, still ? end : step]
}

function Terminal({ directory, command, steps }) {
  const [ref, current] = useSteps(steps)

  return (
    <div ref={ref} className="w-full max-w-[562px] overflow-hidden rounded-[14px] bg-[#0f1213] font-['IBM_Plex_Mono',monospace] font-normal text-muted">
      <div className="flex h-[33px] items-center gap-3.5 border-b border-[#1e2122] pl-[13px]">
        <img src={windowControls} alt="" />
        <p className="flex items-center gap-[5px] text-[10.5px] leading-[14px]">
          <img src={folder} alt="" />
          {directory}
        </p>
      </div>
      <div className="pb-3 pl-4 pr-4 pt-[13px] text-xs leading-5 sm:pl-6 sm:pr-5 sm:text-[15px]">
        <p className="mb-[19px] grid grid-cols-[24px_1fr]"><span>$</span><span>{command}</span></p>
        <ol>
          {steps.map((step, i) => {
            const state = i < current ? 'done' : i === current ? 'active' : 'pending'
            return (
              <li key={step.label} className="mb-[19px] grid grid-cols-[24px_1fr] items-start sm:grid-cols-[24px_184px_1fr]">
                <Status state={state} portrait={step.portrait} />
                <span className="text-white">{step.label}<span className="sr-only">, {state}</span></span>
                <span className="col-start-2 sm:col-start-3">
                  {step.details.map((line) => <span key={line} className="block">{line}</span>)}
                </span>
              </li>
            )
          })}
        </ol>
        <p>$</p>
      </div>
    </div>
  )
}

export default function Process() {
  useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <div className="flex min-h-screen flex-col bg-white px-4 py-2.5 font-geist font-medium text-ink">
      <CustomCursor />
      <SiteHeader />

      <main className="pt-24 sm:pt-[148px]">
        <h1 className="text-xl font-medium tracking-[-0.68px] sm:text-intro">
          <span className="block text-muted">Process.</span>
          <span className="block">How I design and ship, at work and on my own.</span>
        </h1>

        <div className="mt-16 space-y-16">
          {pipelines.map((pipeline) => (
            <section key={pipeline.title} className="grid grid-cols-1 gap-x-5 gap-y-6 lg:grid-cols-[693fr_979fr]">
              <h2 className="text-[32px] leading-10 tracking-[-1.32px]">{pipeline.title}</h2>
              <div className="min-w-0">
                <Terminal directory={pipeline.directory} command={pipeline.command} steps={pipeline.steps} />
                <div className="mt-2.5 border-t border-line py-4">
                  <h3 className="text-xl leading-7 tracking-[-0.52px]">{pipeline.name}</h3>
                  <p className="text-sm leading-[22px] tracking-[-0.08px]">{pipeline.summary}</p>
                </div>
              </div>
            </section>
          ))}
        </div>
      </main>

      <footer className="mt-auto flex justify-between pb-1.5 pt-32 text-xs leading-[21.2px] tracking-[-0.52px]">
        <p>Designed and Developed.</p>
        <p>© 2026</p>
      </footer>
    </div>
  )
}
