'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from '@/components/Img'
import { usePathname } from 'next/navigation'
import Icon from './Icon'
import { useUI } from './UIProvider'
import { useCart } from '@/context/CartContext'

export default function Header() {
  const pathname = usePathname()
  const { panel, openMenu, openCart, bump } = useUI()
  const { itemCount, hydrated } = useCart()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const n = hydrated ? itemCount : 0
  const onShop = pathname === '/boutique' || (pathname.startsWith('/boutique/') && pathname !== '/boutique/lots')
  const nav: [string, string, boolean][] = [
    ['/boutique', 'Tableaux', onShop],
    ['/boutique/lots', 'Lots', pathname === '/boutique/lots'],
    ['/affiches', 'Affiches sans cadre', pathname.startsWith('/affiches')],
    ['/idees-cadeaux', 'Idées cadeaux', pathname.startsWith('/idees-cadeaux')],
    ['/#films', 'Films', false],
    ['/faq', 'Questions', pathname === '/faq'],
  ]

  return (
    <header className={`top${scrolled ? ' scrolled' : ''}`} id="top">
      <div className="wrap row">
        <button
          className="icon-btn menu-btn"
          id="menuBtn"
          type="button"
          aria-label="Ouvrir le menu"
          aria-controls="menu"
          aria-expanded={panel === 'menu'}
          onClick={openMenu}
        >
          <Icon name="menu" />
        </button>
        <Link className="logo" href="/" aria-label="Hurûf, accueil">
          <Image src="/images/logo-nom.png" alt="Hurûf" width={360} height={107} priority />
        </Link>
        <nav className="main" aria-label="Menu principal">
          {nav.map(([href, label, on]) => (
            <Link key={href} href={href} className={on ? 'on' : undefined} aria-current={on ? 'page' : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="hright">
          <button
            className="icon-btn cart-btn"
            id="cartBtn"
            type="button"
            aria-label={n ? `Ouvrir le panier, ${n} article${n > 1 ? 's' : ''}` : 'Ouvrir le panier'}
            aria-controls="cart"
            onClick={openCart}
          >
            <Icon name="bag" />
            <span key={bump} className={`count${n ? '' : ' empty'}${bump ? ' bump' : ''}`} id="count">
              {n}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
