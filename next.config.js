/** @type {import('next').NextConfig} */

const { existsSync } = require('fs')
const { join } = require('path')
const { PHASE_PRODUCTION_BUILD } = require('next/constants')
const { petites, grandes, telles } = require('./lib/photo-tailles.json')

const dev = process.env.NODE_ENV === 'development'

const securityHeaders = [
  // Force HTTPS pendant 2 ans
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  // Personne ne peut afficher le site à l'intérieur du sien
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  // Le navigateur ne devine pas le type d'un fichier
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Les autres sites ne reçoivent que le nom du site, jamais la page
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // Le site ne demande rien de tout ça
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  // Seules sources acceptées : le site lui-même, et Google Analytics (chargé seulement après accord).
  // Le paiement se fait sur la page de Stripe, rien de Stripe n'est chargé ici.
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      // Next.js écrit de petits scripts dans la page ; « eval » ne sert qu'en développement
      `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''} https://www.googletagmanager.com`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://*.google-analytics.com https://www.googletagmanager.com",
      "font-src 'self'",
      "connect-src 'self' https://*.google-analytics.com https://analytics.google.com https://*.analytics.google.com https://www.googletagmanager.com",
      "frame-src 'none'",
      "frame-ancestors 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
]

// Photos remplacées : l'ancienne adresse mène à la nouvelle, pour Google Images et pour une page restée ouverte
const PHOTOS_REMPLACEES = {
  'allah-akbar-2.png': 'allahu-akbar-peche',
  'subhanallah.png': 'subhanallah-peche',
  'bismillah-dore-1.webp': 'bismillah-peche-1',
  'bismillah-dore-2.webp': 'bismillah-peche-2',
  'duo-bismi-1.png': 'duo-bismillah-peche-1',
  'duo-bismi-2.png': 'duo-bismillah-peche-2',
  'duo-bismi-3.png': 'duo-bismillah-peche-3',
  'trio-bismi.png': 'trio-bismillah-peche',
}
const remplacees = Object.entries(PHOTOS_REMPLACEES).flatMap(([avant, apres]) => [
  { source: `/images/products/${avant}`, destination: `/images/products/${apres}.webp`, permanent: true },
  { source: `/photos/products-${avant.split('.')[0]}-:fin(\\d+\\.(?:webp|avif))`, destination: `/photos/products-${apres}-:fin`, permanent: true },
])

const leger = (source, destination) => ({ source, destination, has: [{ type: 'header', key: 'accept', value: '.*image/avif.*' }] })

const nextConfig = {
  // Ne dit pas avec quoi le site est fait
  poweredByHeader: false,
  // Les photos sont prêtes d'avance dans chaque taille (scripts/photos.mjs) : l'hébergeur ne redimensionne rien.
  // Il ne le fait qu'un nombre limité de fois par mois.
  images: { loader: 'custom', loaderFile: './lib/photo.ts', imageSizes: petites, deviceSizes: grandes },
  async rewrites() {
    return {
      // La même photo, plus légère, pour les navigateurs qui savent la lire : presque tous. Les autres gardent le WebP
      beforeFiles: [
        leger('/photos/:photo.webp', '/photos/:photo.avif'),
        // Les feuilles et les dessins montrés tels quels, et les horaires des villes
        leger(`/images/:dossier(${telles.join('|')})/:nom.webp`, '/photos/:dossier-:nom.avif'),
        leger('/calendriers/:ville/:nom.webp', '/photos/calendriers-:ville-:nom.avif'),
      ],
    }
  },
  async redirects() {
    return [
      // Le premier tableau Allahu Akbar, remplacé par deux éditions : Google garde encore sa vieille adresse
      { source: '/boutique/allahu-akbar-grandeur', destination: '/boutique/allahu-akbar-fond-dore', permanent: true },
      ...remplacees,
    ]
  },
  async headers() {
    return [
      {
        // Applique les headers à toutes les pages et routes API
        source: '/(.*)',
        headers: securityHeaders,
      },
      {
        // Une photo déjà vue n'est pas redemandée pendant une semaine
        source: '/photos/:photo',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=31536000' }],
      },
      {
        // Les feuilles du calendrier à colorier : leur page de référence, pour Google (developers.google.com, « canonical », en-tête HTTP)
        source: '/telechargements/:fichier*',
        headers: [{ key: 'Link', value: '<https://www.huruf-paris.fr/calendrier-ramadan>; rel="canonical"' }],
      },
      {
        // La feuille du verset du Trône (après la règle générale : la dernière l'emporte)
        source: '/telechargements/:fichier(ayat-al-kursi.*)',
        headers: [{ key: 'Link', value: '<https://www.huruf-paris.fr/ayat-al-kursi>; rel="canonical"' }],
      },
      {
        source: '/telechargements/:fichier(calligraphie-arabe.*)',
        headers: [{ key: 'Link', value: '<https://www.huruf-paris.fr/calligraphie-arabe>; rel="canonical"' }],
      },
      {
        source: '/telechargements/:fichier(alphabet-arabe.*)',
        headers: [{ key: 'Link', value: '<https://www.huruf-paris.fr/alphabet-arabe>; rel="canonical"' }],
      },
      {
        source: '/telechargements/:fichier(nuit-du-destin.*)',
        headers: [{ key: 'Link', value: '<https://www.huruf-paris.fr/nuit-du-destin>; rel="canonical"' }],
      },
      {
        source: '/telechargements/:fichier(cartes?-aid-moubarak.*)',
        headers: [{ key: 'Link', value: '<https://www.huruf-paris.fr/aid-moubarak>; rel="canonical"' }],
      },
      {
        // Les feuilles d'une ville : la page de référence est celle de la ville
        source: '/calendriers/:ville/:fichier*',
        headers: [{ key: 'Link', value: '<https://www.huruf-paris.fr/calendrier-ramadan/:ville>; rel="canonical"' }],
      },
    ]
  },
}

module.exports = (phase) => {
  // Mieux vaut une mise en ligne refusée qu'une boutique sans photos
  if (phase === PHASE_PRODUCTION_BUILD && !existsSync(join(__dirname, 'public/photos'))) {
    throw new Error('Les photos ne sont pas prêtes : lancer « npm run build », qui les prépare d’abord')
  }
  return nextConfig
}
