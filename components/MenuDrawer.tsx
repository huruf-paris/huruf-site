'use client'

import Link from 'next/link'
import Image from 'next/image'
import Icon from './Icon'
import { MENU_KEYS } from '@/data/site'

const LINKS: [string, string][] = [
  ['/boutique', 'Tableaux encadrés'],
  ['/affiches', 'Affiches sans cadre'],
  ['/boutique/lots', 'Lots de tableaux'],
  ['/idees-cadeaux', 'Idées cadeaux'],
  ['/#films', 'Nos films'],
  ['/faq', 'Questions'],
]

export default function MenuDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <aside className={`drawer left${open ? ' on' : ''}`} id="menu" aria-label="Menu" aria-hidden={!open}>
      <div className="d-head">
        <Link className="logo" href="/" onClick={onClose} aria-label="Hurûf, accueil">
          <Image src="/images/logo-nom.png" alt="Hurûf" width={360} height={107} />
        </Link>
        <button className="icon-btn" type="button" data-close aria-label="Fermer le menu" onClick={onClose}>
          <Icon name="close" />
        </button>
      </div>
      <div className="d-body">
        <ul className="menu-links">
          {LINKS.map(([href, label]) => (
            <li key={href}>
              <Link href={href} onClick={onClose}>
                {label} <Icon name="right" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="menu-keys" id="menuKeys">
          {MENU_KEYS.map(([icon, text]) => (
            <div key={text}>
              <Icon name={icon} />
              {text}
            </div>
          ))}
        </div>
        <p className="menu-more">
          <Link href="/a-propos" onClick={onClose}>
            À propos
          </Link>
          <Link href="/contact" onClick={onClose}>
            Nous écrire
          </Link>
        </p>
      </div>
    </aside>
  )
}
