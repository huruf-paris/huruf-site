import Icon from './Icon'

/** Questions en accordéon. Les réponses sont toujours dans la page (lisibles par les moteurs de recherche). */
export default function Faq({ items }: { items: [string, string | string[]][] }) {
  return (
    <div className="faq">
      {items.map(([q, a]) => (
        <details className="q" key={q}>
          <summary>
            {q}
            <Icon name="plus" />
          </summary>
          {(Array.isArray(a) ? a : [a]).map((t) => (
            <p key={t}>{t}</p>
          ))}
        </details>
      ))}
    </div>
  )
}
