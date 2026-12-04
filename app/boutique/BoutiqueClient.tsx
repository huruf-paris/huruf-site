'use client'

import { motion } from 'framer-motion'
import ProductCard from '@/components/ProductCard'
import { SectionDivider } from '@/components/IslamicOrnament'
import { products } from '@/data/products'

export default function BoutiquePage() {
  const singles = products.filter((p) => !p.isBundle)
  const bundles = products.filter((p) => p.isBundle)

  return (
    <>
      {/* Header */}
      <section className="pt-40 pb-6 px-6 bg-night text-center">
        <div className="max-w-3xl mx-auto">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="font-cormorant text-gold/60 text-sm tracking-[0.3em] uppercase mb-4"
          >
            Collection
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="font-playfair text-pearl text-5xl md:text-6xl font-light mb-4"
          >
            La Boutique
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
            className="font-cormorant text-pearl/55 text-xl italic leading-relaxed"
          >
            Compositions de calligraphie arabe, imprimées sur papier d'art et encadrées avec soin.
            <br />
            Choisissez l'oeuvre qui vous ressemble.
          </motion.p>
        </div>
      </section>

      {/* ───── Tableaux simples ───── */}
      <section className="pt-14 pb-6 bg-night">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="font-playfair text-pearl text-2xl font-light mb-8 border-b border-gold/10 pb-4 px-6"
          >
            Tableaux individuels
          </motion.h2>

          {/* Mobile : carrousel swipe */}
          <div className="sm:hidden">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pl-6 pr-6 pb-4">
              {singles.map((product, i) => (
                <div key={product.id} className="flex-none w-[78vw] snap-center">
                  <ProductCard product={product} index={i} />
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-1.5 mt-3 px-6">
              {singles.map((_, i) => (
                <div key={i} className={`h-px transition-all duration-300 ${i === 0 ? 'w-6 bg-gold/60' : 'w-3 bg-gold/20'}`} />
              ))}
            </div>
            <p className="text-center font-cormorant text-pearl/25 text-xs tracking-widest uppercase mt-3 px-6">
              Glisser pour découvrir →
            </p>
          </div>

          {/* Tablette / Desktop : grille */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-6">
            {singles.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* ───── Packs / Bundles ───── */}
      <section className="py-14 bg-night">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="mb-8 border-b border-gold/10 pb-4 px-6"
          >
            <h2 className="font-playfair text-pearl text-2xl font-light">
              Packs &amp; Collections
            </h2>
            <p className="font-cormorant text-pearl/45 text-base mt-1 italic">
              Des associations choisies pour créer une composition murale harmonieuse.
            </p>
          </motion.div>

          {/* Mobile : carrousel swipe */}
          <div className="sm:hidden">
            <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-none pl-6 pr-6 pb-4">
              {bundles.map((product, i) => (
                <div key={product.id} className="flex-none w-[78vw] snap-center">
                  <ProductCard product={product} index={i} />
                </div>
              ))}
            </div>
            <div className="flex justify-center gap-1.5 mt-3 px-6">
              {bundles.map((_, i) => (
                <div key={i} className={`h-px transition-all duration-300 ${i === 0 ? 'w-6 bg-gold/60' : 'w-3 bg-gold/20'}`} />
              ))}
            </div>
            <p className="text-center font-cormorant text-pearl/25 text-xs tracking-widest uppercase mt-3 px-6">
              Glisser pour découvrir →
            </p>
          </div>

          {/* Tablette / Desktop : grille */}
          <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
            {bundles.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </section>

      <SectionDivider />

      {/* Bloc sur mesure */}
      <section className="py-16 px-6 bg-night">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="text-center py-16 border border-gold/10"
          >
            <h2 className="font-playfair text-pearl text-2xl md:text-3xl font-light mb-3">
              Vous cherchez un mot précis ?
            </h2>
            <p className="font-cormorant text-pearl/55 text-lg italic mb-8 max-w-md mx-auto">
              Faites une commande sur mesure — nous composerons le mot de votre choix et vous enverrons un devis sous 48h.
            </p>
            <a
              href="/sur-mesure"
              className="inline-flex items-center gap-3 font-cormorant text-gold border border-gold/40 px-8 py-3.5 tracking-widest uppercase text-sm hover:bg-gold/5 hover:border-gold transition-all duration-300"
            >
              Demander une création personnalisée
            </a>
          </motion.div>
        </div>
      </section>
    </>
  )
}
