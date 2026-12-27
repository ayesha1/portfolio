import { useEffect } from 'react'
import CustomCursor from '../components/CustomCursor'
import SiteHeader from '../components/SiteHeader'
import RecommendationsSection from '../components/RecommendationsSection'

/* From the Figma "Experience" and "Tools" frames. */
const experience = [
  { company: 'Logitech', tags: ['Hybrid', 'Full-time'], current: true, role: 'Senior Product Designer', length: 'Present', dates: 'Since Jun 2026' },
  { company: 'Napster Corp. (formerly Infinite Reality)', tags: ['AI / XR', 'Full-time'], role: 'Senior Product Designer | AI, Web3D & XR', length: '11 months', dates: 'Oct 2024 – Aug 2025' },
  { company: 'Thoughtworks', tags: ['Consulting', 'Full-time'], role: 'Product Designer', length: '2 years 4 months', dates: 'Jun 2021 – Sep 2023' },
  { company: 'SONAPHI', tags: ['Startup', 'Health Tech'], role: 'Founding Product Designer', length: '10 months', dates: 'Aug 2020 – May 2021' },
  { company: 'Travonde', tags: ['Contract'], role: 'UX Engineer', length: '9 months', dates: 'Dec 2019 – Aug 2020' },
  { company: 'Blue Shield of California Foundation', tags: ['Foundation', 'Contract'], role: 'Catalyst, Tech Consultant & Experience Designer (Incubator-Accelerator Program)', dates: 'Sep 2019 – Nov 2019' },
  { company: 'WeightWatchers', tags: ['Internship'], role: 'Software Engineer Intern', dates: 'May 2018 – Aug 2018' },
  { company: 'NeuroLeap Corp', tags: ['Internship'], role: 'Software Engineer Intern', dates: 'Nov 2017 – Jan 2018' },
  { company: 'NuLeaf Tech, Inc', tags: ['Contract'], role: 'User Experience Designer', length: '8 months', dates: 'Aug 2016 – Mar 2017' },
  { company: 'La Rose Skin Care Center', tags: ['Contract'], role: 'Web Developer', dates: 'Jan 2017 – Feb 2017' },
  { company: 'Gloopt Inc', tags: ['Internship'], role: 'Software Engineer Intern', length: '2015' },
]

const tools = [
  { name: 'Figma (yes I still use Figma)', use: "used for fine tuning, design system, components, tokens and when I run out of company's AI tokens" },
  { name: 'Claude/Codex', use: 'used for prototyping, creating agents for research, QA, being a harsh critique' },
  { name: 'HTML/CSS/React basics', use: 'useful for communicating with AI and using less tokens' },
  { name: 'Rive', use: 'animations' },
  { name: 'Unity, Blender', use: 'for 3D asset creations with Claude' },
]

/* A heading on the left and ruled rows on the right. */
function Section({ title, children }) {
  return (
    <section className="grid grid-cols-1 gap-x-5 gap-y-6 lg:grid-cols-[693fr_979fr]">
      <h2 className="text-[32px] leading-10 tracking-[-1.32px]">{title}</h2>
      <ul>{children}</ul>
    </section>
  )
}

function Row({ name, tags = [], current, detail, children }) {
  return (
    <li className="flex flex-col gap-x-6 gap-y-1 border-t border-line py-4 sm:flex-row sm:items-start">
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

        <div className="mt-16 space-y-32">
          <RecommendationsSection matchPage />

          <Section title="Experience">
            {experience.map((job) => (
              <Row key={job.company} name={job.company} tags={job.tags} current={job.current} detail={job.role}>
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
        </div>
      </main>

      <footer className="mt-auto flex justify-between pb-1.5 pt-64 text-xs leading-[21.2px] tracking-[-0.52px]">
        <p>Designed and Developed.</p>
        <p>© 2026</p>
      </footer>
    </div>
  )
}
