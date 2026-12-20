import Link from 'next/link'
import type { Product } from '@/data/products'

/** Le premier mot reconnu dans « À offrir » mène aux conseils de cette idée (data/cadeaux.ts) */
const ADVICE: [RegExp, string, string][] = [
  [/mariage|mariés|fiançailles/i, 'mariage', 'pour un mariage'],
  [/naissance|jeunes parents/i, 'naissance', 'pour une naissance'],
  [/emménage|nouvelle maison|premier appartement|crémaillère/i, 'maison', 'pour une nouvelle maison'],
  [/parents|mère|maman/i, 'parents', 'pour vos parents'],
  [/ramadan|aïd/i, 'ramadan-aid', 'pour le Ramadan et l’Aïd'],
  [/hajj|omra/i, 'omra', 'pour un retour de Omra'],
  [/examen|études|étudiant|diplôme|concours/i, 'etudes', 'pour les études'],
  [/épreuve|moment difficile|période compliquée|dans la peine|jours meilleurs|longue attente/i, 'moment-difficile', 'pour un moment difficile'],
]

function adviceFor(gift: string) {
  const found = ADVICE.map(([words, id, label]) => ({ at: gift.search(words), id, label })).filter((x) => x.at >= 0)
  return found.sort((a, b) => a.at - b.at)[0]
}

/** « À offrir » et « Sa place », en bas d'une fiche, tableau ou affiche. */
export default function ForWhom({ product: p }: { product: Product }) {
  if (!p.gift || !p.place) return null
  const advice = adviceFor(p.gift)
  return (
    <dl className="forwho">
      <div>
        <dt>À offrir</dt>
        <dd>
          {p.gift}
          {advice && (
            <>
              <br />
              <Link href={`/idees-cadeaux/${advice.id}`}>Nos conseils {advice.label}</Link>
            </>
          )}
        </dd>
      </div>
      <div>
        <dt>Sa place</dt>
        <dd>{p.place}</dd>
      </div>
    </dl>
  )
}
