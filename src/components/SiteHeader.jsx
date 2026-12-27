import { Link, useLocation } from 'react-router-dom'

const links = [
  { label: 'Work', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Playground', to: '/playground' },
  { label: 'Process', to: '/process' },
]

export default function SiteHeader() {
  const { pathname } = useLocation()

  return (
    <header className="flex min-h-10 flex-wrap items-center justify-between gap-y-2 text-ui sm:grid sm:grid-cols-[1fr_auto_1fr]">
      <span className="text-ink">Ayesha Khan</span>
      <nav className="order-last flex w-full flex-wrap justify-between gap-x-2 sm:order-none sm:w-auto sm:justify-center sm:gap-x-6">
        {links.map(({ label, to }) => {
          const active = to === pathname
          const tone = active ? 'text-ink' : 'text-muted'
          return (
            <Link key={label} to={to} aria-current={active ? 'page' : undefined} className={`${tone} transition-colors hover:text-ink`}>
              {label}
            </Link>
          )
        })}
      </nav>
      <a href="mailto:ayeshakay786@gmail.com" className="text-ink sm:justify-self-end">Contact</a>
    </header>
  )
}
