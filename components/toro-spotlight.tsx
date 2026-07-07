'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { MessageCircle, Sparkles, Shield, Clock, Zap } from 'lucide-react'
import { copy } from '../copy'
import { trackWhatsAppClick } from './tracking'
import FuturisticBg from './futuristic-bg'

type Props = {
  city: string
  onQuoteClick: () => void
  whatsappContext?: { date?: string; eventType?: string; packageName?: string }
}

export default function ToroSpotlight({ city, onQuoteClick, whatsappContext }: Props) {
  const reduceMotion = useReducedMotion()

  const whatsappHref = (() => {
    const msg = encodeURIComponent(
      copy.whatsappMessage({ city, date: whatsappContext?.date, eventType: whatsappContext?.eventType, packageName: whatsappContext?.packageName })
    )
    return `https://wa.me/${copy.contact.whatsapp.replace(/\D/g, '')}?text=${msg}`
  })()

  return (
    <section id="toro-meccanico" className="relative section-padding overflow-hidden">
      <FuturisticBg />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Central showcase card */}
          <motion.div
            initial={reduceMotion ? {} : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative order-1 lg:order-1"
          >
            <div className="absolute -inset-4 bg-gradient-to-br from-cyan-400/20 via-violet-500/10 to-transparent rounded-[2rem] blur-2xl" />

            <div className="relative rounded-[1.75rem] border border-white/12 bg-white/[0.04] backdrop-blur-xl overflow-hidden shadow-[0_0_80px_-20px_rgba(34,211,238,0.25)]">
              <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

              <div className="p-3 sm:p-4">
                <div className="relative aspect-[3/4] sm:aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-white/10 to-white/5">
                  <Image
                    src="/catalog/toro-meccanico.png"
                    alt="Noleggio Toro Meccanico FuturoEventi - attrazione per eventi aziendali e feste"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain object-center p-2"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#030712]/80 via-transparent to-transparent" />
                </div>
              </div>

              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <h2 className="text-center text-2xl sm:text-3xl font-bold tracking-tight text-white font-display">
                  TORO MECCANICO
                </h2>

                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-4 py-3 text-center backdrop-blur">
                    <div className="text-xs font-semibold tracking-wider text-cyan-300/80 uppercase">Standard</div>
                    <div className="mt-1 text-2xl sm:text-3xl font-bold text-white">€400</div>
                    <div className="mt-0.5 text-[11px] text-white/50">4 ore · operatore incluso</div>
                  </div>
                  <div className="rounded-xl border border-violet-400/25 bg-violet-400/10 px-4 py-3 text-center backdrop-blur relative">
                    <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 rounded-full bg-violet-500 px-2.5 py-0.5 text-[10px] font-bold text-white uppercase tracking-wide">
                      Top
                    </div>
                    <div className="text-xs font-semibold tracking-wider text-violet-300/80 uppercase">Pro</div>
                    <div className="mt-1 text-2xl sm:text-3xl font-bold text-white">€600</div>
                    <div className="mt-0.5 text-[11px] text-white/50">5 ore · musica inclusa</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SEO content + CTAs */}
          <motion.div
            initial={reduceMotion ? {} : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="order-2 lg:order-2"
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="h-8 w-[3px] rounded-full bg-gradient-to-b from-cyan-400 to-cyan-400/20" />
              <span className="text-xs font-bold tracking-[0.2em] uppercase text-cyan-400">Attrazione principale</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-[1.1] font-display">
              Noleggio Toro Meccanico: lo show che fa parlare tutti
            </h2>

            <p className="mt-5 text-lg text-white/65 leading-relaxed">
              {copy.hero.subtitle}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {[
                { icon: Shield, text: 'Operatore incluso' },
                { icon: Clock, text: 'Montaggio rapido' },
                { icon: Zap, text: 'Assicurazione RC' },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-sm text-white/75">
                  <Icon size={14} className="text-cyan-400" />
                  {text}
                </div>
              ))}
            </div>

            <p className="mt-6 text-sm text-white/50">{copy.hero.proofLine}</p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => { trackWhatsAppClick(city); window.open(whatsappHref, '_blank') }}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3.5 text-base font-semibold text-white shadow-[0_0_40px_-8px_rgba(16,185,129,0.6)] transition hover:bg-emerald-400 hover:shadow-[0_0_50px_-8px_rgba(16,185,129,0.8)]"
              >
                <MessageCircle size={20} />
                {copy.hero.cta.whatsapp}
              </button>
              <button
                type="button"
                onClick={onQuoteClick}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-base font-semibold text-white backdrop-blur transition hover:bg-white/10 hover:border-cyan-400/30"
              >
                <Sparkles size={20} className="text-cyan-400" />
                {copy.hero.cta.quote}
              </button>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 text-sm text-emerald-400/90">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              {copy.availability.badge}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
