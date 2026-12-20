import AffichesView from '@/components/affiches/AffichesView'
import { PostersGuide } from '@/components/guide/ShopGuide'
import { getAffiche, lowestAffiche } from '@/data/affiches'
import { eur, plain } from '@/lib/format'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Affiches islam en calligraphie arabe, sans cadre',
  description: plain(
    `Affiches islam de la taille A4 au 50 × 70 et au 61 × 91 cm : Alhamdulillah, Ramadan, Ayat al-Kursi, Sabr, Nour. Sans cadre, dès ${eur(lowestAffiche())}. Duos et trios.`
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
  return (
    <>
      <AffichesView />
      <PostersGuide />
    </>
  )
}
