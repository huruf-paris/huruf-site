import Link from 'next/link'
import Image from '@/components/Img'
import Icon from './Icon'
import CookieSettingsLink from './CookieSettingsLink'
import { PIECES } from '@/data/pieces'
import { CONTACT_EMAIL, SHIP_ZONE, SOCIALS } from '@/data/site'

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
              <ul>
                <li>
                  <Link href="/boutique">Tableaux encadrés</Link>
                </li>
                <li>
                  <Link href="/affiches">Affiches sans cadre</Link>
                </li>
                <li>
                  <Link href="/boutique/lots">Triptyques et duos</Link>
                </li>
                <li>
                  <Link href="/sur-mesure">Trouver un mot</Link>
                </li>
                <li>
                  <Link href="/#films">Nos films</Link>
                </li>
                <li>
                  <Link href="/a-propos">À propos</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2>Idées</h2>
              <ul>
                <li>
                  <Link href="/idees-cadeaux">Idées cadeaux</Link>
                </li>
                <li>
                  <Link href="/idees-cadeaux/mariage">Cadeau de mariage</Link>
                </li>
                <li>
                  <Link href="/idees-cadeaux/naissance">Cadeau de naissance</Link>
                </li>
                <li>
                  <Link href="/idees-cadeaux/maison">Cadeau de crémaillère</Link>
                </li>
                <li>
                  <Link href="/idees-cadeaux/ramadan-aid">Cadeau pour l’Aïd</Link>
                </li>
                <li>
                  <Link href="/decoration-ramadan">Déco Ramadan</Link>
                </li>
                <li>
                  <Link href="/calligraphie-arabe">Calligraphie arabe, sept styles</Link>
                </li>
                <li>
                  <Link href="/alphabet-arabe">Alphabet arabe à imprimer</Link>
                </li>
                <li>
                  <Link href="/ramadan">Horaires du Ramadan 2027</Link>
                </li>
                <li>
                  <Link href="/calendrier-ramadan">Calendrier à colorier, gratuit</Link>
                </li>
                <li>
                  <Link href="/nuit-du-destin">Nuit du destin 2027</Link>
                </li>
                <li>
                  <Link href="/aid-moubarak">Aïd moubarak, cartes gratuites</Link>
                </li>
                <li>
                  <Link href="/ayat-al-kursi">Ayat al-Kursi, à imprimer</Link>
                </li>
              </ul>
            </div>
            <div>
              <h2>Aide</h2>
              <ul>
                <li>
                  <Link href="/faq">Questions</Link>
                </li>
                <li>
                  <Link href="/faq#livraison">Livraison et retours</Link>
                </li>
                <li>
                  <Link href="/contact">Nous écrire</Link>
                </li>
                <li>
                  <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>Par pièce</h2>
              <ul>
                {PIECES.map((r) => (
                  <li key={r.path}>
                    <Link href={r.path}>{r.short}</Link>
                  </li>
                ))}
              </ul>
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
