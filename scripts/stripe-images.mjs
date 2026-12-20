// Images de la page de paiement Stripe : une copie JPEG par tableau et par bois, une par affiche.
// À relancer après l'ajout d'un tableau, d'une affiche ou d'une photo :
//   node scripts/stripe-images.mjs
// Lit data/products.ts et data/affiches.ts (seules sources) et suit la même règle que lib/order.ts :
// photo dans le bois choisi si elle existe (<id>-<bois>.jpg), sinon la
// photo principale du tableau ou de l'affiche (<id>.jpg).
import { readFileSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import vm from 'node:vm'
import ts from 'typescript'
import sharp from 'sharp'

const root = process.cwd()
// Les fichiers de données n'appellent leurs imports (dates, prix) que dans des fonctions : on ne s'en sert pas ici
const load = (file) => {
  const src = readFileSync(join(root, file), 'utf8')
  const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
  const mod = { exports: {} }
  vm.runInNewContext(js, { module: mod, exports: mod.exports, require: () => ({}) })
  return mod.exports
}
const products = [...load('data/products.ts').products, ...load('data/affiches.ts').affiches]

const outDir = join(root, 'public/images/stripe')
mkdirSync(outDir, { recursive: true })

const jobs = []
for (const p of products) {
  if (p.outOfStock) continue // ne peut pas être commandé
  let fallback = false
  for (const wood of ['noyer', 'naturel']) {
    const g = p.gallery?.[wood]
    if (g?.length) jobs.push([g[0], `${p.id}-${wood}.jpg`])
    else fallback = true
  }
  if (fallback) jobs.push([p.images[0], `${p.id}.jpg`])
}

for (const [from, name] of jobs) {
  const out = join(outDir, name)
  await sharp(join(root, 'public', from))
    .resize({ width: 480, withoutEnlargement: true })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 80, mozjpeg: true })
    .toFile(out)
  console.log(`${name.padEnd(36)} ${Math.round(statSync(out).size / 1024)} Ko  (${from})`)
}
