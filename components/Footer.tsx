import Link from 'next/link'
import Image from '@/components/Img'
import Icon from './Icon'
import CookieSettingsLink from './CookieSettingsLink'
import { PIECES } from '@/data/pieces'
import { CONTACT_EMAIL, SHIP_ZONE, SOCIALS } from '@/data/site'

type Lien = [href: string, texte: string]

const BOUTIQUE: Lien[] = [
  ['/boutique', 'Tableaux encadrés'],
  ['/affiches', 'Affiches sans cadre'],
  ['/boutique/lots', 'Triptyques et duos'],
  ['/sur-mesure', 'Trouver un mot'],
  ['/#films', 'Nos films'],
  ['/a-propos', 'À propos'],
]

const IDEES: Lien[] = [
  ['/idees-cadeaux', 'Idées cadeaux'],
  ['/idees-cadeaux/mariage', 'Cadeau de mariage'],
  ['/idees-cadeaux/naissance', 'Cadeau de naissance'],
  ['/idees-cadeaux/maison', 'Cadeau de crémaillère'],
  ['/idees-cadeaux/ramadan-aid', 'Cadeau pour l’Aïd'],
  ['/decoration-ramadan', 'Déco Ramadan'],
]

/** Les pages qu'on vient lire ou imprimer, sans rien acheter */
const GRATUIT: Lien[] = [
  ['/ramadan', 'Horaires du Ramadan 2027'],
  ['/calendrier-ramadan', 'Calendrier à colorier'],
  ['/nuit-du-destin', 'Nuit du destin 2027'],
  ['/aid-moubarak', 'Cartes Aïd moubarak'],
  ['/ayat-al-kursi', 'Ayat al-Kursi, à imprimer'],
  ['/alphabet-arabe', 'Alphabet arabe à imprimer'],
  ['/calligraphie-arabe', 'Calligraphie arabe'],
]

const AIDE: Lien[] = [
  ['/faq', 'Questions'],
  ['/faq#livraison', 'Livraison et retours'],
  ['/contact', 'Nous écrire'],
]

const Liens = ({ de }: { de: Lien[] }) => (
  <ul>
    {de.map(([href, texte]) => (
      <li key={href}>
        <Link href={href}>{texte}</Link>
      </li>
    ))}
  </ul>
)

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <Image src="/images/logo.png" alt="Hurûf, calligraphie arabe encadrée, Paris" width={360} height={274} />
            <p>Tableaux de calligraphie arabe au format 30 × 40 cm, livrés dans leur cadre. Et des affiches sans cadre, en cinq tailles.</p>
            <p>Livraison offerte {SHIP_ZONE}.</p>
          </div>
          <div className="fcols">
            <div>
              <h2>Boutique</h2>
              <Liens de={BOUTIQUE} />
            </div>
            <div>
              <h2>Idées</h2>
              <Liens de={IDEES} />
            </div>
            <div>
              <h2>Par pièce</h2>
              <Liens de={PIECES.map((r) => [r.path, r.short])} />
              <h2 className="f2">Aide</h2>
              <Liens de={AIDE} />
              <a className="mail" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
            </div>
            <div>
              <h2>Gratuit</h2>
              <Liens de={GRATUIT} />
              <h2 className="f2">Nous suivre</h2>
              <div className="socials">
                <a href={SOCIALS.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <Icon name="ig" />
                </a>
                <a href={SOCIALS.tiktok} aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                  <Icon name="tiktok" />
                </a>
                <a href={SOCIALS.pinterest} aria-label="Pinterest" target="_blank" rel="noopener noreferrer">
                  <Icon name="pinterest" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 Hurûf Paris</span>
          <span>
            <Link href="/cgv">CGV</Link> · <Link href="/mentions-legales">Mentions légales</Link> ·{' '}
            <Link href="/mentions-legales#donnees">Confidentialité</Link> · <CookieSettingsLink />
          </span>
        </div>
      </div>
    </footer>
  )
}
