'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { catalogItems, catalogCategories, type CatalogCategory } from '../data/catalog'
import SectionHeader from './ui/section-header'
import FuturisticBg from './futuristic-bg'

export default function CatalogSection() {
  const [active, setActive] = useState<CatalogCategory>('tutti')

  const filtered = active === 'tutti' ? catalogItems : catalogItems.filter((i) => i.category === active)

  return (
    <section id="catalogo" className="relative section-padding overflow-hidden">
      <FuturisticBg variant="subtle" />

      <div className="container-custom relative z-10">
        <SectionHeader
          kicker="Catalogo Attrazioni"
          title="Noleggio giostre, gonfiabili e attrazioni per eventi"
          subtitle="Toro meccanico, carosello, giostra a cavalli, pungiball, gonfiabili sportivi e giostre natalizie. Noleggio per eventi a Milano, Bergamo e tutta la Lombardia."
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {catalogCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActive(cat.id)}
              className={
                'rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ' +
                (active === cat.id
                  ? 'bg-cyan-400/15 border border-cyan-400/40 text-cyan-300 shadow-[0_0_20px_-5px_rgba(34,211,238,0.4)]'
                  : 'border border-white/10 bg-white/5 text-white/60 hover:text-white/80 hover:border-white/20')
              }
            >
              {cat.label}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, idx) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: idx * 0.03 }}
                className={
                  'group relative rounded-2xl border overflow-hidden transition-all duration-500 ' +
                  (item.featured
                    ? 'col-span-2 sm:col-span-2 lg:col-span-2 row-span-2 border-cyan-400/30 bg-white/[0.06] shadow-[0_0_60px_-15px_rgba(34,211,238,0.3)]'
                    : 'border-white/10 bg-white/[0.03] hover:border-cyan-400/25 hover:bg-white/[0.06] hover:shadow-[0_0_40px_-15px_rgba(34,211,238,0.2)]')
                }
              >
                <Link href={item.href} className="absolute inset-0 z-10" aria-label={`Noleggio ${item.name}: scheda e disponibilità`} />
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className={`relative ${item.featured ? 'aspect-[4/5]' : 'aspect-[3/4]'}`}>
                  <Image
                    src={item.image}
                    alt={`Noleggio ${item.name} - FuturoEventi`}
                    fill
                    sizes={item.featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 50vw, 25vw'}
                    className="object-contain object-center p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/90 via-[#030712]/20 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className={`font-bold text-white tracking-tight ${item.featured ? 'text-lg md:text-xl' : 'text-sm md:text-base'}`}>
                    {item.name.toUpperCase()}
                  </h3>
                  {item.priceFrom && (
                    <div className="mt-1 text-xs font-semibold text-cyan-400">da {item.priceFrom}</div>
                  )}
                </div>

                {item.featured && (
                  <div className="absolute top-3 right-3 rounded-full bg-cyan-400/20 border border-cyan-400/40 px-2.5 py-1 text-[10px] font-bold text-cyan-300 uppercase tracking-wider">
                    Bestseller
                  </div>
                )}
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
