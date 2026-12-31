import { useEffect } from 'react'
import CustomCursor from '../components/CustomCursor'
import SiteHeader from '../components/SiteHeader'
import RecommendationsSection from '../components/RecommendationsSection'
import profile from '../home-media/profile.jpg'
import logitechLogo from '../home-media/logos/logitech.webp'
import napsterLogo from '../home-media/logos/napster.svg'
import thoughtworksLogo from '../home-media/logos/thoughtworks.png'

const logos = {
  logitech: { src: logitechLogo, className: 'h-16' },
  napster: { src: napsterLogo, className: 'box-content h-6 rounded-full bg-ink px-5 py-3' },
  thoughtworks: { src: thoughtworksLogo, className: 'h-8' },
}

/* From the Figma "Experience" and "Tools" frames. */
const experience = [
  { company: 'Logitech', logo: logos.logitech, tags: ['Hybrid', 'Full-time'], current: true, role: 'Senior Product Designer', length: 'Present', dates: 'Since Jun 2026' },
  { company: 'Napster Corp. (formerly Infinite Reality)', logo: logos.napster, tags: ['AI / XR', 'Full-time'], role: 'Senior Product Designer | AI, Web3D & XR', length: '11 months', dates: 'Oct 2024 – Aug 2025' },
  { company: 'Thoughtworks', logo: logos.thoughtworks, tags: ['Consulting', 'Full-time'], role: 'Product Designer', length: '2 years 4 months', dates: 'Jun 2021 – Sep 2023' },
  { company: 'SONAPHI', tags: ['Startup', 'Health Tech'], role: 'Founding Product Designer', length: '10 months', dates: 'Aug 2020 – May 2021' },
  { company: 'Travonde', tags: ['Contract'], role: 'UX Engineer', length: '9 months', dates: 'Dec 2019 – Aug 2020' },
  { company: 'Blue Shield of California Foundation', tags: ['Foundation', 'Contract'], role: 'Catalyst, Tech Consultant & Experience Designer (Incubator-Accelerator Program)', dates: 'Sep 2019 – Nov 2019' },
  { company: 'WeightWatchers', tags: ['Internship'], role: 'Software Engineer Intern', dates: 'May 2018 – Aug 2018' },
  { company: 'NeuroLeap Corp', tags: ['Internship'], role: 'Software Engineer Intern', dates: 'Nov 2017 – Jan 2018' },
  { company: 'NuLeaf Tech, Inc', tags: ['Contract'], role: 'User Experience Designer', length: '8 months', dates: 'Aug 2016 – Mar 2017' },
  { company: 'La Rose Skin Care Center', tags: ['Contract'], role: 'Web Developer', dates: 'Jan 2017 – Feb 2017' },
  { company: 'Gloopt Inc', tags: ['Internship'], role: 'Software Engineer Intern', length: '2015' },
]

const agents = [
  { name: 'sharpay', use: 'scrapes the internet and pulls patterns from top apps' },
  { name: 'garcia', use: 'researches Reddit comments, YouTube comments and app reviews' },
  { name: 'design-qa', use: 'checks designs against spacing, fonts, colors and common patterns I trained it on' },
]

const tools = [
  {
    name: 'Agents',
    use: agents.map((agent) => (
      <span key={agent.name} className="block">
        <span className="font-geist-mono text-xs">{agent.name}</span>: {agent.use}
      </span>
    )).concat(<span key="more" className="block">…and many more, but these are my top three.</span>),
  },
  { name: 'Figma (yes I still use Figma)', use: "used for fine tuning, design system, components, tokens and when I run out of company's AI tokens" },
  { name: 'Claude/Codex', use: 'used for prototyping, creating agents for research, QA, being a harsh critique' },
  { name: 'HTML/CSS/React basics', use: 'useful for communicating with AI and using less tokens' },
  { name: 'Rive', use: 'animations' },
  { name: 'Unity, Blender', use: 'for 3D asset creations with Claude' },
]

/* A company name in the blurb that shows its logo above on hover or focus. */
function LogoHover({ logo, children }) {
  return (
    <span tabIndex={0} className="group/logo relative inline-block cursor-default">
      {children}
      <span aria-hidden="true" className="pointer-events-none absolute bottom-full left-1/2 mb-2 w-max -translate-x-1/2 rounded-xl border border-line bg-white p-2 opacity-0 shadow-lg transition-opacity duration-300 group-hover/logo:opacity-100 group-focus/logo:opacity-100">
        <img src={logo.src} alt="" className={`max-w-none ${logo.className}`} />
      </span>
    </span>
  )
}

/* A heading on the left and ruled rows on the right. */
function Section({ title, children }) {
  return (
    <section className="grid grid-cols-1 gap-x-5 gap-y-6 lg:grid-cols-[693fr_979fr]">
      <h2 className="text-[32px] leading-10 tracking-[-1.32px]">{title}</h2>
      <ul>{children}</ul>
    </section>
  )
}

function Row({ name, tags = [], current, logo, detail, children }) {
  return (
    <li className="group relative flex flex-col gap-x-6 gap-y-1 border-t border-line py-4 sm:flex-row sm:items-start">
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <h3 className="text-xl leading-7 tracking-[-0.52px]">{name}</h3>
          {(tags.length > 0 || current) && (
            <p className="flex flex-wrap gap-2 font-geist-mono text-[10px] font-normal uppercase leading-[21.2px] tracking-[0.64px]">
              {tags.map((tag) => <span key={tag} className="rounded-full bg-line px-2">{tag}</span>)}
              {current && <span className="rounded-full bg-[#34c759]/30 px-2">Current</span>}
            </p>
          )}
        </div>
        <p className="text-sm leading-[22px] tracking-[-0.08px]">{detail}</p>
      </div>
      {logo && (
        <img
          src={logo.src}
          alt=""
          className={`pointer-events-none absolute right-full top-1/2 mr-10 hidden -translate-y-1/2 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:block ${logo.className}`}
        />
      )}
      {children}
    </li>
  )
}

export default function About() {
  useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <div className="flex min-h-screen flex-col bg-white px-4 py-2.5 font-geist font-medium text-ink">
      <CustomCursor />
      <SiteHeader />

      <main className="pt-24 sm:pt-[148px]">
        <h1 className="text-xl font-medium tracking-[-0.68px] sm:text-intro">
          <span className="block text-muted">About.</span>
          <span className="block">Nine years of designing and shipping products.</span>
        </h1>

        <div className="mt-16 grid grid-cols-1 gap-x-5 gap-y-10 lg:grid-cols-[693fr_979fr]">
          <img src={profile} alt="Ayesha Khan" className="size-56 rounded-full object-cover lg:size-72" />

          <div className="max-w-2xl space-y-4 text-base leading-7 tracking-[-0.2px]">
            <p className="text-xl leading-8 tracking-[-0.52px]">I’m Ayesha (<span lang="tr">Ayşe</span> or <bdi lang="ar">عائشة</bdi>, eye-SHEH), which means lively. I’m a Senior Product Designer at <LogoHover logo={logos.logitech}>Logitech</LogoHover>, designing AI experiences for streamers. I like the messy early part, when the problem is fuzzy and the technology is new.</p>
            <p>I dig into where AI hallucinates and how to set guardrails, orchestrate agents for real workflows, and prototype in code to find what’s worth shipping.</p>
            <p>Off the clock, I’m building my own apps and answering to my boss, my green cheek conure.</p>
          </div>
        </div>

        <div className="mt-16 space-y-32">
          <Section title="Experience">
            {experience.map((job) => (
              <Row key={job.company} name={job.company} tags={job.tags} current={job.current} logo={job.logo} detail={job.role}>
                <div className="shrink-0 whitespace-nowrap opacity-[0.82] sm:text-right">
                  {job.length && <p className="text-sm leading-7 tracking-[-0.52px]">{job.length}</p>}
                  {job.dates && <p className={`font-geist-mono text-xs font-normal tracking-[0.64px] ${job.length ? 'leading-[21.2px]' : 'leading-7'}`}>{job.dates}</p>}
                </div>
              </Row>
            ))}
          </Section>

          <Section title="Tools">
            {tools.map((tool) => <Row key={tool.name} name={tool.name} detail={tool.use} />)}
          </Section>

          <RecommendationsSection matchPage />
        </div>
      </main>

      <footer className="mt-auto flex justify-between pb-1.5 pt-64 text-xs leading-[21.2px] tracking-[-0.52px]">
        <p>Designed and Developed.</p>
        <p>© 2026</p>
      </footer>
    </div>
  )
}
