'use client'

import { useMemo } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { copy } from '../copy'
import FuturisticBg from './futuristic-bg'
import MediaCard from './MediaCard'

type Props = {
  city: string
  onCityChange: (city: string) => void
  onQuoteClick: () => void
  whatsappContext?: { date?: string; eventType?: string; packageName?: string }
}

export default function Hero({ city, onCityChange, onQuoteClick, whatsappContext }: Props) {
  const reduceMotion = useReducedMotion()

  const titleParts = useMemo(() => {
    const title = copy.hero.title
    const key = 'Last Man Standing'
    const idx = title.indexOf(key)
    if (idx === -1) return { before: title, key: '', after: '' }
    return { before: title.slice(0, idx), key, after: title.slice(idx + key.length) }
  }, [])

  return (
    <section className="relative min-h-[85vh] flex items-end justify-center overflow-hidden pb-16 pt-28">
      <FuturisticBg />

      {/* Video background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-20"
          poster="/hero/futuroeventi-hero.jpg"
        >
          <source src={copy.hero.trailer.src} type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-[#030712]/40 via-[#030712]/70 to-[#030712]" />
      </div>

      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={reduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-1.5 text-xs font-semibold tracking-wider text-cyan-300 uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            Futuro Eventi · Lombardia
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.08] tracking-tight font-display">
            <span className="text-gradient">{titleParts.before}</span>
            {titleParts.key && (
              <span className="relative inline-block text-white">
                {titleParts.key}
                <span className="absolute -bottom-1 left-0 right-0 h-[3px] rounded-full bg-gradient-to-r from-cyan-400/60 via-violet-400/40 to-transparent" />
              </span>
            )}
            <span className="text-white/80">{titleParts.after}</span>
          </h1>

          <p className="mt-6 text-lg md:text-xl text-white/55 max-w-2xl mx-auto leading-relaxed">
            {copy.hero.subtitle}
          </p>

          <div className="mt-10 max-w-3xl mx-auto">
            <MediaCard
              label={copy.hero.trailer.label}
              meta={copy.hero.trailer.meta}
              aspect="21/9"
              kind="video"
              src={copy.hero.trailer.src}
              posterSrc={copy.hero.trailer.posterSrc}
              className="rounded-2xl border-cyan-400/10"
            />
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {copy.hero.trustPills.map((pill) => (
              <span key={pill} className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs text-white/60 backdrop-blur">
                {pill}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#toro-meccanico"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 hover:text-cyan-400/80 transition-colors"
        aria-label="Scorri al toro meccanico"
      >
        <span className="text-xs tracking-wider uppercase">Toro Meccanico</span>
        <ChevronDown size={20} className="animate-bounce" />
      </motion.a>
    </section>
  )
}
