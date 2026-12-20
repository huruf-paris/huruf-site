import { Fragment } from 'react'
import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Alegreya_Sans } from 'next/font/google'
import localFont from 'next/font/local'
import '@/styles/globals.css'
import { CartProvider } from '@/context/CartContext'
import NowProvider from '@/components/NowProvider'
import TopBand from '@/components/TopBand'
import UIProvider from '@/components/UIProvider'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PageTransitions from '@/components/PageTransitions'
import CookieBanner from '@/components/CookieBanner'
import Analytics from '@/components/Analytics'
import Compteur from '@/components/Compteur'
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo'
import { SOCIALS, CONTACT_EMAIL } from '@/data/site'

// Polices servies par le site lui-même (pas d'appel à Google Fonts dans le navigateur)
const serif = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-serif',
  display: 'swap',
})

// Italique : seulement pour les avis, chargée quand elle sert
const serifItalic = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['500'],
  style: ['italic'],
  variable: '--font-serif-i',
  display: 'swap',
  preload: false,
})

const sans = Alegreya_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-sans',
  display: 'swap',
})

// Arabe : seulement sur les produits, chargée quand elle sert. Amiri (licence libre, à côté du fichier), réduite à
// l'alphabet arabe : 32 Ko au lieu de 120. Sans les petites voyelles : un mot qui en porte demande une autre coupe.
const arabic = localFont({
  src: '../styles/polices/amiri-arabe.woff2',
  weight: '700',
  style: 'normal',
  variable: '--font-ar',
  display: 'swap',
  preload: false,
  adjustFontFallback: 'Times New Roman',
})

const DESCRIPTION =
  'Tableaux de calligraphie arabe au format 30 × 40 cm, livrés dans leur cadre en bois, teinte noyer ou naturelle. Dès 34,99 €, livraison offerte en Europe.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Hurûf Paris : tableaux de calligraphie arabe encadrés',
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  keywords: [
    'calligraphie arabe',
    'tableau calligraphie arabe',
    'tableau arabe encadré',
    'décoration islamique',
    'cadeau musulman',
    'tableau islamique',
    'tableau Salam',
    'tableau Sabr',
    'tableau Hubb',
    'tableau Bismillah',
    'tableau Subhanallah',
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  icons: {
    icon: [
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    title: 'Hurûf Paris : tableaux de calligraphie arabe encadrés',
    description: DESCRIPTION,
    locale: 'fr_FR',
    type: 'website',
    siteName: SITE_NAME,
    url: SITE_URL,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Hurûf Paris : tableaux de calligraphie arabe encadrés',
    description: DESCRIPTION,
    images: [DEFAULT_OG_IMAGE.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Coller ici, entre les guillemets, le code donné par Google Search Console
    // (méthode « Balise HTML » : uniquement la valeur de content="...")
    google: '',
    other: {
      'p:domain_verify': 'f7600052ddaa9dfbd47079dce9c7750c',
    },
  },
}

/**
 * Le site est refait au plus toutes les heures : les offres datées et les moments de l'année restent
 * justes dans le HTML, même pour Google. Dans le navigateur, components/NowProvider.tsx corrige à la minute.
 */
export const revalidate = 3600

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#ffffff',
}

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/logo.png`,
  description: 'Tableaux de calligraphie arabe au format 30 × 40 cm, livrés dans leur cadre en bois.',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '60 Rue François Ier',
    addressLocality: 'Paris',
    postalCode: '75008',
    addressCountry: 'FR',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    email: CONTACT_EMAIL,
    contactType: 'customer service',
    availableLanguage: 'French',
  },
  sameAs: [SOCIALS.instagram, SOCIALS.tiktok, SOCIALS.pinterest],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${serif.variable} ${serifItalic.variable} ${sans.variable} ${arabic.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
        <a className="skip" href="#main">
          Aller au contenu
        </a>
        <NowProvider builtAt={Date.now()}>
          <TopBand />
          <CartProvider>
            <UIProvider>
              <CookieBanner />
              <Header />
              <main id="main">
                {/* Ce Fragment nommé est utile : sans lui, si le code de app/error.tsx arrive un peu après le reste, React
                    perd sa place dans <main> et refait toute la page (erreur 418, React 19 livré avec Next 15.5). */}
                <Fragment key="page">{children}</Fragment>
              </main>
              <Footer />
              <PageTransitions />
            </UIProvider>
          </CartProvider>
        </NowProvider>
        <Analytics />
        <Compteur />
      </body>
    </html>
  )
}
