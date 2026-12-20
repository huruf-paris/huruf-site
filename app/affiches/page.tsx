import AffichesView from '@/components/affiches/AffichesView'
import { getAffiche, lowestAffiche } from '@/data/affiches'
import { eur, plain } from '@/lib/format'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Affiches de calligraphie arabe sans cadre',
  description: plain(
    `Alhamdulillah, Ramadan, Ayat al-Kursi, Sabr, Darna : affiches de calligraphie arabe sans cadre, en cinq tailles, dès ${eur(lowestAffiche())}. Duos, trios, lot de 4.`
  ),
  path: '/affiches',
  image: {
    url: getAffiche('trio-nour-rahma-sabr')!.cover,
    width: 1254,
    height: 1254,
    alt: 'Trois affiches de calligraphie arabe au mur : Nour, Rahma et Sabr',
  },
})

export default function AffichesPage() {
  return <AffichesView />
}
