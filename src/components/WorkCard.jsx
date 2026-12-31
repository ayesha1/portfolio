import { Link } from 'react-router-dom'

/* Renders a router link, an external link, or a plain div when there is no page yet. */
function Target({ to, href, children, ...props }) {
  if (to) return <Link to={to} {...props}>{children}</Link>
  if (href) return <a href={href} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>
  return <div {...props}>{children}</div>
}

const spans = {
  narrow: 'lg:col-span-4',
  wide: 'lg:col-span-8',
  half: 'lg:col-span-6',
}

const shapes = {
  narrow: 'aspect-[561/698]',
  wide: 'aspect-[1125/698]',
  half: 'aspect-[1125/698] lg:aspect-[843/698]',
}

export default function WorkCard({ id, size, title, client, to, href, interactive, tags = [], hidden, stretch, children }) {
  /* Interactive media (the chat demo) must not sit inside a link. */
  const Media = interactive ? 'div' : Target
  const mediaProps = interactive ? {} : { to, href, 'aria-label': title }

  /* In the full grid, narrow cards set the row height and wide cards stretch
     to match. Filtered, a wide card can be alone in a row, so it keeps its ratio. */
  const stretched = size === 'wide' && stretch ? 'lg:aspect-auto lg:flex-1' : ''

  /* Cards that leave the site turn the cursor into an arrow. */
  const cursor = href ? { 'data-card': true, 'data-cursor': 'arrow' } : {}

  return (
    <article id={id} className={`${hidden ? 'hidden' : 'flex'} scroll-mt-4 flex-col gap-2 ${spans[size]}`}>
      <Media {...mediaProps} {...cursor} className={`relative block overflow-hidden border border-line bg-surface ${shapes[size]} ${stretched}`}>
        {children}
      </Media>
      <Target to={to} href={href} {...cursor} className="block text-ui">
        <h3 className="text-ink">{title}</h3>
        <p className="text-muted">{client}</p>
      </Target>
      <ul aria-label="Tags" className="flex flex-wrap gap-1">
        {tags.map((tag) => (
          <li key={tag} className="rounded-full bg-line px-2 text-label font-normal uppercase text-muted">{tag}</li>
        ))}
      </ul>
    </article>
  )
}
