import Link from 'next/link'
import Image from 'next/image'
import Icon from './Icon'
import CookieSettingsLink from './CookieSettingsLink'
import { CONTACT_EMAIL, SOCIALS } from '@/data/site'

export default function Footer() {
  return (
    <footer className="site">
      <div className="wrap">
        <div className="fgrid">
          <div className="fbrand">
            <Image src="/images/logo.png" alt="Hurûf, calligraphie arabe encadrée, Paris" width={360} height={274} />
            <p>Tableaux de calligraphie arabe au format 30 × 40 cm, livrés dans leur cadre.</p>
          </div>
          <div className="fcols">
            <div>
              <h4>Boutique</h4>
              <ul>
                <li>
                  <Link href="/boutique">Tous les tableaux</Link>
                </li>
                <li>
                  <Link href="/boutique/lots">Les lots</Link>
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
              <h4>Aide</h4>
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
              <h4>Nous suivre</h4>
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
