// Prépare toutes les tailles des photos du site : public/images/affiches/sabr-1.webp donne public/photos/affiches-sabr-1-660.avif,
// affiches-sabr-1-660.webp, et ainsi de suite, dans les largeurs de lib/photo-tailles.json. Pendant une visite, rien n'est redimensionné :
// ce sont de simples fichiers. (L'hébergeur sait le faire à la volée, mais un nombre limité de fois par mois.)
// Lancé tout seul avant « npm run build » et « npm run dev ». Une photo déjà faite n'est pas refaite : .next/cache est gardé d'une fois à l'autre.
import sharp from 'sharp'
import { createHash } from 'node:crypto'
import { copyFile, mkdir, readFile, readdir, rename, stat, unlink, writeFile } from 'node:fs/promises'
import { join, parse, relative, sep } from 'node:path'

const { petites, grandes, accueil } = JSON.parse(await readFile('lib/photo-tailles.json', 'utf8'))
const CACHE = '.next/cache/photos'
const OUT = 'public/photos'
// Montrés tels quels, sans passer par components/Img.tsx : images pour Google, Pinterest et le paiement, dessins et feuilles déjà en deux tailles
const TELS_QUELS = ['flux', 'epingles', 'stripe', 'ayat-al-kursi', 'alphabet-arabe', 'calligraphie-arabe']
// Une grande photo se regarde de près : un peu plus de finesse qu'une vignette. Le WebP demande un chiffre 1,6 fois plus haut pour le même rendu
const finesse = (w) => (w < 660 ? 47 : w < 1254 ? 49 : w === 1254 ? 52 : 57)
const FORMATS = {
  avif: (s, q) => s.avif({ quality: q, effort: 3 }),
  webp: (s, q) => s.webp({ quality: Math.round(q * 1.6) }),
}

const debut = Date.now()
sharp.concurrency(1) // plusieurs photos à la fois, chacune sur un seul fil : trois fois plus rapide
await mkdir(CACHE, { recursive: true })
await mkdir(OUT, { recursive: true })
const existe = (f) => stat(f).catch(() => null)

const sources = [
  ...(await readdir('public/images', { recursive: true, withFileTypes: true })).map((e) => join(e.parentPath, e.name)),
  ...(await readdir('public/films')).map((n) => join('public/films', n)),
].filter((f) => /\.(webp|png|jpe?g)$/.test(f) && !TELS_QUELS.includes(relative('public/images', f).split(sep)[0]))

const attendus = new Map() // fichier du site -> sa photo d'origine
const enCours = new Map() // deux photos identiques, ou deux largeurs au-delà de l'original : un seul fichier fabriqué
let faits = 0
let octets = 0

async function fabrique(garde, image) {
  if (await existe(garde)) return
  await writeFile(`${garde}.tmp`, await image())
  await rename(`${garde}.tmp`, garde)
  faits++
}

async function prepare(source) {
  const buf = await readFile(source)
  const cle = createHash('sha1').update(String(FORMATS.avif) + FORMATS.webp).update(buf).digest('hex').slice(0, 16)
  const { width: large } = await sharp(buf).metadata()
  let pixels // lue une seule fois, et seulement s'il manque une taille
  const image = async (largeur) => {
    pixels ??= sharp(buf).rotate().raw().toBuffer({ resolveWithObject: true })
    const { data, info } = await pixels
    return sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } }).resize({ width: largeur })
  }
  const { dir, name } = parse(relative('public', source))
  const nom = [...dir.split(sep).filter((d) => d !== 'images'), name].join('-')
  for (const w of [...petites, ...grandes, ...(nom.startsWith('accueil-') && large > grandes.at(-1) ? [accueil] : [])]) {
    const reelle = Math.min(w, large) // jamais agrandie
    for (const [ext, encode] of Object.entries(FORMATS)) {
      const fichier = `${nom}-${w}.${ext}`
      if (attendus.has(fichier)) throw new Error(`Deux photos donnent ${fichier} : ${attendus.get(fichier)} et ${source}`)
      attendus.set(fichier, source)
      const garde = join(CACHE, `${cle}-${reelle}-${finesse(w)}.${ext}`)
      if (!enCours.has(garde)) enCours.set(garde, fabrique(garde, async () => encode(await image(reelle), finesse(w)).toBuffer()))
      await enCours.get(garde)
      const [a, b] = await Promise.all([stat(garde), existe(join(OUT, fichier))])
      if (!b || a.size !== b.size || a.mtimeMs > b.mtimeMs) await copyFile(garde, join(OUT, fichier))
      octets += a.size
    }
  }
}

const file = [...sources]
await Promise.all(Array.from({ length: 6 }, async () => { while (file.length) await prepare(file.shift()) }))
// Photos retirées du site, anciens réglages
for (const f of await readdir(OUT)) if (!attendus.has(f)) await unlink(join(OUT, f))
for (const f of await readdir(CACHE)) if (!enCours.has(join(CACHE, f))) await unlink(join(CACHE, f))
console.log(`Photos : ${sources.length} originales, ${attendus.size} fichiers, ${Math.round(octets / 1e6)} Mo, ${faits} fabriqués, ${((Date.now() - debut) / 1000).toFixed(1)} s`)
