import Link from 'next/link'
import Faq from '@/components/Faq'
import Promises from '@/components/Promises'
import WordFinder from '@/components/guide/WordFinder'
import { fr } from '@/lib/format'
import { pageMeta } from '@/lib/seo'

/**
 * On ne fait plus de sur-mesure depuis le 13/12/2026, mais des gens arrivent encore ici depuis Google : on le dit tout de
 * suite, puis on les aide à trouver leur mot parmi ceux qui existent.
 */
export const metadata = pageMeta({
  title: 'Votre mot en calligraphie arabe, déjà prêt',
  description:
    'Vous cherchez une calligraphie arabe personnalisée ? Nous n’en faisons plus, mais votre mot est peut-être déjà prêt : patience, amour, paix, lumière… Tapez-le.',
  path: '/sur-mesure',
})

const QUESTIONS: [string, string][] = [
  [
    'Faites-vous les prénoms en calligraphie arabe ?',
    'Non, plus maintenant. Mais Nour, Rahma et Tawfiq sont aussi des prénoms, et ces trois mots existent en affiche.',
  ],
  ['Puis-je changer la couleur ou la taille d’un modèle ?', 'Les couleurs, non. Les affiches sans cadre existent en cinq tailles, de 21 × 30 à 61 × 91 cm. Les tableaux encadrés font 30 × 40 cm, en noyer ou en bois naturel.'],
  ['Comment être sûr de l’orthographe en arabe ?', 'Chaque mot est vérifié avant d’être mis en vente. Les versets sont comparés au texte du Coran, lettre par lettre.'],
]

export default function SurMesurePage() {
  return (
    <div className="wrap page guide">
      <div className="page-head">
        <h1>Le mot que vous cherchez</h1>
        <p className="sub">{fr('Nous ne faisons plus de sur-mesure. Mais votre mot est peut-être déjà prêt : tapez-le.')}</p>
      </div>
      <WordFinder />
      <section className="sec tight" aria-labelledby="questionsT">
        <div className="sec-head">
          <h2 id="questionsT">Questions</h2>
        </div>
        <Faq items={QUESTIONS.map(([q, a]) => [fr(q), fr(a)])} />
        <p className="page-links">
          <Link className="lnk" href="/idees-cadeaux">
            Choisir selon la personne
          </Link>
          <Link className="lnk" href="/boutique">
            Tous les tableaux encadrés
          </Link>
          <Link className="lnk" href="/affiches">
            Toutes les affiches sans cadre
          </Link>
        </p>
      </section>
      <Promises />
    </div>
  )
}
