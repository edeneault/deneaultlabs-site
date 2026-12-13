import type { Card } from '../content'

export function CardGrid({ cards }: { cards: Card[] }) {
  return (
    <div className="grid">
      {cards.map((card) => (
        <article key={card.title} className="card">
          <h3>{card.href ? <a href={card.href}>{card.title}</a> : card.title}</h3>
          <p>{card.body}</p>
          {card.links && (
            <p className="links">
              {card.links.map((l, i) => (
                <span key={l.href}>
                  {i > 0 && ' · '}
                  <a href={l.href}>{l.label}</a>
                </span>
              ))}
            </p>
          )}
        </article>
      ))}
    </div>
  )
}
