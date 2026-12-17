// Images de la page de paiement Stripe : une copie JPEG par tableau et par bois.
// À relancer après l'ajout d'un tableau ou d'un rendu du studio :
//   node scripts/stripe-images.mjs
// Lit data/products.ts (seule source) et suit la même règle que lib/order.ts :
// rendu du studio dans le bois choisi s'il existe (<id>-<bois>.jpg), sinon la
// photo principale du tableau (<id>.jpg).
import { readFileSync, mkdirSync, statSync } from 'node:fs'
import { join } from 'node:path'
import vm from 'node:vm'
import ts from 'typescript'
import sharp from 'sharp'

const root = process.cwd()
const src = readFileSync(join(root, 'data/products.ts'), 'utf8')
const js = ts.transpileModule(src, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } }).outputText
const mod = { exports: {} }
vm.runInNewContext(js, { module: mod, exports: mod.exports })
const { products } = mod.exports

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
