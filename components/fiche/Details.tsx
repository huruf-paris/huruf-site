import { ORIGINS, PAPER } from '@/data/affiches'
import { COLORS, SPELLINGS } from '@/data/mots'
import { SHIP_ZONE } from '@/data/site'
import type { Product } from '@/data/products'

/**
 * « Détails de l'article » : de quoi c'est fait, toujours ouvert, le même bloc pour un tableau et pour une affiche.
 * Seulement ce qui est sûr. Le papier des affiches : data/affiches.ts, PAPER.
 */
type Row = [string, string]

const SHIPPING: Row = ['Livraison', `Offerte ${SHIP_ZONE}`]

/** Chacun écrit le mot à sa façon : on reconnaît la sienne */
const spelled = (p: Product): Row[] => (SPELLINGS[p.name] ? [['Aussi écrit', SPELLINGS[p.name]]] : [])

const posterRows = (p: Product, pieces: number): Row[] => [
  ['Contenu', `${pieces > 1 ? `${pieces} affiches` : 'Une affiche'}, sans cadre`],
  ['Papier', PAPER.sheet],
  ['Finition', `Mate, sans reflets. Un film protège ${pieces > 1 ? 'les affiches' : 'l’affiche'} des rayures et des frottements.`],
  ['Impression', `Haute définition, ${PAPER.where}`],
  ['Tailles', 'De 21 × 30 à 61 × 91 cm, tailles courantes : un cadre acheté en magasin convient, sans rien découper.'],
  ['Dessin', `${p.poster?.look}. ${p.poster?.origin ? ORIGINS[p.poster.origin].made : 'Créé chez Hurûf.'}`],
  ...(COLORS[p.slug] ? [['Couleurs', COLORS[p.slug].join(', ')] as Row] : []),
  ...spelled(p),
  SHIPPING,
]

const paintingRows = (p: Product, pieces: number): Row[] => {
  const many = pieces > 1
  return [
    ['Contenu', many ? `${pieces} tableaux, déjà dans leur cadre` : 'Un tableau, déjà dans son cadre'],
    ['Format', `30 × 40 cm${many ? ' chacun' : ''}, plus le cadre`],
    ['Cadre', 'En bois, teinte noyer ou naturelle, au même prix'],
    ['Impression', 'Haute définition, chez un imprimeur professionnel'],
    ...(p.calligraphyDescription && !p.isBundle ? [['Couleurs', p.calligraphyDescription.replace(/\.$/, '')] as Row] : []),
    ['Accrochage', many ? 'Attaches fournies, il ne manque que les clous' : 'Attache fournie, il ne manque qu’un clou'],
    ...spelled(p),
    SHIPPING,
  ]
}

export default function Details({ product: p, pieces }: { product: Product; pieces: number }) {
  const rows = p.poster ? posterRows(p, pieces) : paintingRows(p, pieces)
  return (
    <section className="specs" aria-labelledby="specsT">
      <h2 id="specsT">Détails de l’article</h2>
      <dl>
        {rows.map(([what, text]) => (
          <div key={what}>
            <dt>{what}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
